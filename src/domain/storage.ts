import { openDB } from "idb";
import {
  initialState,
  stateSchema,
  type AppState,
  type Question,
} from "./model";
import { lessonById } from "./content";
import { addDays } from "./scheduler";
import { studyTopicById } from "./studyPlan";
import { foundationById } from "../learning/foundations";
import {
  parseCatalogue,
  type SourceCatalogue,
  type ResourceKind,
} from "./catalogue";
// Per-lesson question index; the first question with an id wins, exactly like
// `questions.find`. Keyed by the (static) questions array, rebuilt if its
// length changes, so results stay identical to the linear lookups.
type QuestionIndex = { size: number; byId: Map<string, Question> };
const questionIndexes = new WeakMap<readonly Question[], QuestionIndex>();
function questionById(questions: readonly Question[], id: string) {
  let index = questionIndexes.get(questions);
  if (!index || index.size !== questions.length) {
    const byId = new Map<string, Question>();
    for (const q of questions) if (!byId.has(q.id)) byId.set(q.id, q);
    index = { size: questions.length, byId };
    questionIndexes.set(questions, index);
  }
  return index.byId.get(id);
}
export function validateState(input: unknown): AppState {
  const state = stateSchema.parse(input);
  if (Object.keys(state.topicProgress).some((id) => !studyTopicById(id)))
    throw Error("UNKNOWN_STUDY_TOPIC");
  const theoryKeys = new Set<string>();
  for (const record of state.theoryReviewCompletions) {
    const key = `${record.topicId}:${record.anchorDate}:${record.stage}`;
    if (
      !studyTopicById(record.topicId) ||
      theoryKeys.has(key) ||
      record.completedDate < addDays(record.anchorDate, record.stage - 1)
    )
      throw Error("INVALID_THEORY_REVIEW");
    theoryKeys.add(key);
  }
  for (const [lessonId, answers] of Object.entries(state.foundationAttempts)) {
    const lesson = foundationById(lessonId);
    if (!lesson) throw Error("UNKNOWN_FOUNDATION");
    for (const [key, a] of Object.entries(answers)) {
      const check = lesson.checks[Number(key)];
      if (!/^\d+$/.test(key) || !check || a.correct !== (a.selected === check.answer))
        throw Error("INVALID_FOUNDATION_ATTEMPT");
    }
  }
  const ids = new Set<string>();
  for (const session of state.sessions) {
    if (ids.has(session.id)) throw Error("DUPLICATE_SESSION");
    ids.add(session.id);
    const lesson = lessonById(session.lessonId);
    if (!lesson) throw Error("UNKNOWN_LESSON");
    if (!lesson.questions.length) throw Error("LESSON_HAS_NO_QUESTION_SET");
    const questionIds = new Set<string>();
    for (const r of session.responses) {
      const q = questionById(lesson.questions, r.questionId);
      if (
        !q ||
        r.selected >= q.options.length ||
        r.correct !== (r.selected === q.answer) ||
        questionIds.has(r.questionId)
      )
        throw Error("INVALID_RESPONSE");
      questionIds.add(r.questionId);
    }
  }
  const reviewIds = new Set<string>();
  for (const review of state.reviews) {
    if (
      reviewIds.has(review.id) ||
      !ids.has(review.originSessionId) ||
      !lessonById(review.lessonId) ||
      (review.completedSessionId && !ids.has(review.completedSessionId))
    )
      throw Error("INVALID_REVIEW");
    reviewIds.add(review.id);
  }
  if (state.draft) {
    const d = state.draft;
    const lesson = lessonById(d.lessonId);
    // Drafts without questionIds use the lesson order, as before.
    const order = d.questionIds;
    const current = !lesson
      ? undefined
      : order
        ? questionById(lesson.questions, order[d.index])
        : lesson.questions[d.index];
    if (
      !lesson ||
      !current ||
      (order &&
        (new Set(order).size !== order.length ||
          order.some((qid) => !questionById(lesson.questions, qid)))) ||
      (d.selected !== null && d.selected >= current.options.length) ||
      (!d.checked && (d.helpLevel ?? 0) > 0 && !d.hint) ||
      (d.reviewId && !reviewIds.has(d.reviewId))
    )
      throw Error("INVALID_DRAFT");
    for (const r of d.responses) {
      const q = questionById(lesson.questions, r.questionId);
      if (
        !q ||
        r.selected >= q.options.length ||
        r.correct !== (r.selected === q.answer)
      )
        throw Error("INVALID_DRAFT_RESPONSE");
    }
  }
  return state;
}
let database: ReturnType<typeof openDB> | undefined;
function db() {
  if (!database) {
    const pending = openDB("yksmania", 2, {
      upgrade(d) {
        if (!d.objectStoreNames.contains("state")) d.createObjectStore("state");
        if (!d.objectStoreNames.contains("documents"))
          d.createObjectStore("documents", { keyPath: "id" });
        if (!d.objectStoreNames.contains("catalogue"))
          d.createObjectStore("catalogue");
      },
      blocking() {
        void database?.then((d) => d.close());
        database = undefined;
      },
      terminated() {
        database = undefined;
      },
    });
    database = pending;
    void pending.catch(() => {
      if (database === pending) database = undefined;
    });
  }
  return database;
}

export async function loadState(): Promise<AppState> {
  const d = await db();
  const data = await d.get("state", "current");
  if (!data) return initialState();
  const state = validateState(data);
  if (JSON.stringify(data) !== JSON.stringify(state))
    await d.put("state", state, "current");
  return state;
}
export async function saveState(state: AppState): Promise<void> {
  const d = await db();
  await d.put("state", validateState(state), "current");
}
export interface LocalDocument {
  id: string;
  name: string;
  subjectId: string;
  size: number;
  type: string;
  addedAt: string;
  blob: Blob;
  kind?: ResourceKind;
  sourceIds?: string[];
  subjectIds?: string[];
  topicIds?: string[];
}
export async function putDocument(doc: LocalDocument) {
  const d = await db();
  await d.put("documents", doc);
}
export async function getDocuments(): Promise<LocalDocument[]> {
  const d = await db();
  return d.getAll("documents");
}
export async function deleteDocument(id: string) {
  const d = await db();
  await d.delete("documents", id);
}
export async function parseBackup(text: string): Promise<AppState> {
  if (text.length > 20_000_000) throw Error("BACKUP_TOO_LARGE");
  return validateState(JSON.parse(text));
}

export async function getCatalogue(): Promise<SourceCatalogue | null> {
  const d = await db();
  const c = await d.get("catalogue", "current");
  return c ? parseCatalogue(JSON.stringify(c)) : null;
}
export async function putCatalogue(c: SourceCatalogue) {
  const verified = parseCatalogue(JSON.stringify(c));
  const d = await db();
  await d.put("catalogue", verified, "current");
}
