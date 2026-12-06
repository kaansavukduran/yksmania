import {
  reviewStages,
  type AppState,
  type Draft,
  type Lesson,
  type Review,
  type ReviewStage,
  type Session,
} from "./model";
import { addDays, localDate, nextAvailable } from "./scheduler";
import {
  completionDates,
  studyTopicById,
  studyTopics,
  lessonTopic,
} from "./studyPlan";
import { lessonById } from "./content";
import { pickTwin, solvedIndependentlyBy } from "./twinQuestion";

export const repeatName = (stage: ReviewStage) =>
  stage === 3 ? "İlk tekrar" : stage === 7 ? "İkinci tekrar" : "Son tekrar";
export const theoryReviewKey = (
  topicId: string,
  anchor: string,
  stage: ReviewStage,
) => `theory:${topicId}:${anchor}:d${stage}`;
export type LearningReview = {
  id: string;
  kind: "theory" | "questions";
  title: string;
  topicId?: string;
  lessonId?: string;
  stage: ReviewStage;
  anchorDate: string;
  targetDate: string;
  scheduled: string | null;
  completedDate?: string;
  completedSessionId?: string;
  // Yalnız performanceReviewPlan doldurur (learningReviewPlan çıktısı aynı kalır).
  originalDueDate?: string;
  dueDate?: string;
  status?: "upcoming" | "due" | "repair" | "sealed";
  attempts?: number;
  lastAttemptDate?: string;
  repairQuestionIds?: string[];
};
// Shared capacity for theory recall and existing question reviews. Original targets
// never change when capacity, availability or today's date changes.
export function learningReviewPlan(
  state: AppState,
  from = localDate(),
): LearningReview[] {
  return buildPlan(state, from, false);
}
/**
 * F4 · Sonuca bağlı tekrar takvimi. learningReviewPlan ile aynı kapasite
 * kuralı; farkı soru tekrarlarında: bir aşama yalnız mühürlenince
 * (REVIEW_SEAL_RATIO) tamamlanmış sayılır. Mühürlenmeyen aşama, son denemenin
 * ertesi günü vadeli kısa onarım tekrarı olarak açık kalır. Özgün hedef
 * (targetDate = originalDueDate) ve sonraki aşamaların tarihleri değişmez.
 */
export function performanceReviewPlan(
  state: AppState,
  from = localDate(),
): LearningReview[] {
  return buildPlan(state, from, true);
}
/**
 * Tamamlanmamış (mühürlenmemiş) tekrarlar, performans kuralıyla, kapasiteye
 * yerleştirilmeden (scheduled = null); vade sırasıyla. Plan hesapları içindir.
 */
export function openPerformanceReviews(state: AppState, from = localDate()): LearningReview[] {
  return buildPlan(state, from, true, false).filter((e) => !e.completedDate);
}
function buildPlan(
  state: AppState,
  from: string,
  performance: boolean,
  schedule = true,
): LearningReview[] {
  const records = new Map(
    state.theoryReviewCompletions.map((r) => [
      theoryReviewKey(r.topicId, r.anchorDate, r.stage),
      r,
    ]),
  );
  const entries: LearningReview[] = [];
  for (const [topicId, anchorDate] of completionDates(state, "theory")) {
    const topic = studyTopicById(topicId);
    if (!topic) continue;
    for (const stage of reviewStages) {
      const id = theoryReviewKey(topicId, anchorDate, stage);
      const targetDate = addDays(anchorDate, stage - 1);
      const completedDate = records.get(id)?.completedDate;
      entries.push({
        id,
        kind: "theory",
        title: topic.title,
        topicId,
        stage,
        anchorDate,
        targetDate,
        scheduled: null,
        completedDate,
        ...(performance
          ? {
              originalDueDate: targetDate,
              dueDate: targetDate,
              status: completedDate
                ? ("sealed" as const)
                : from < targetDate
                  ? ("upcoming" as const)
                  : ("due" as const),
            }
          : {}),
      });
    }
  }
  const sessions = new Map(state.sessions.map((s) => [s.id, s]));
  const outcomes = performance ? reviewOutcomes(state, from) : undefined;
  for (const review of state.reviews) {
    const base: LearningReview = {
      ...review,
      kind: "questions",
      title: lessonById(review.lessonId)?.title.tr ?? review.lessonId,
      topicId: lessonTopic[review.lessonId],
      scheduled: null,
      completedDate: review.completedSessionId
        ? sessions.get(review.completedSessionId)?.date
        : undefined,
    };
    const outcome = outcomes?.get(review.id);
    if (!outcome) {
      entries.push(base);
      continue;
    }
    entries.push({
      ...base,
      completedDate: outcome.sealedDate,
      completedSessionId: outcome.sealedSessionId,
      originalDueDate: outcome.originalDueDate,
      dueDate: outcome.dueDate,
      status: outcome.status,
      attempts: outcome.attempts.length,
      lastAttemptDate: outcome.attempts.at(-1)?.date,
      repairQuestionIds:
        outcome.status === "repair" ? outcome.repairQuestionIds : undefined,
    });
  }
  const due = (e: LearningReview) => e.dueDate ?? e.targetDate;
  const positions = new Map(studyTopics.map((t) => [t.id, t.order]));
  entries.sort(
    (a, b) =>
      due(a).localeCompare(due(b)) ||
      (positions.get(a.topicId ?? "") ?? 9999) -
        (positions.get(b.topicId ?? "") ?? 9999) ||
      a.stage - b.stage ||
      (a.kind === b.kind ? 0 : a.kind === "theory" ? -1 : 1),
  );
  if (!schedule) return entries;
  const load = new Map<string, number>();
  return entries.map((entry) => {
    if (entry.completedDate) return entry;
    let day = due(entry) < from ? from : due(entry);
    for (let i = 0; i < 366; i++) {
      const candidate = nextAvailable(day, state.settings);
      if (!candidate) return entry;
      if ((load.get(candidate) ?? 0) + 10 <= state.settings.dailyMinutes) {
        load.set(candidate, (load.get(candidate) ?? 0) + 10);
        return { ...entry, scheduled: candidate };
      }
      day = addDays(candidate, 1);
    }
    return entry;
  });
}

/*
 * F4 · Sonuca bağlı tekrar kuralı (5 Aralık 2026). Her şey kayıtlı
 * oturumlardan türetilir; yeni alan saklanmaz, eski kayıtlar göç olmadan
 * aynı kuralla okunur.
 *  - Deneme: reviewId'si bu tekrar olan (ya da completedSessionId'nin
 *    gösterdiği) cevaplı oturum. Cevapsız oturum deneme sayılmaz.
 *  - Mühür: denemede yardımsız doğru / cevaplanan ≥ %70.
 *  - Mühürlenmeyen aşama "repair" olur: son denemenin ertesi günü vadeli,
 *    yalnız kaçırılan sorular (yanlış ya da yardımlı) ve ikizlerinden oluşan
 *    kısa onarım. Onarım da aynı eşikle mühürler.
 *  - Özgün vade (originalDueDate = targetDate) ve sonraki aşamaların
 *    tarihleri hiç değişmez; eylem tarihleri denemelerde durur.
 */
export const REVIEW_SEAL_RATIO = 0.7;
export const REPAIR_MAX_QUESTIONS = 12;
export type ReviewStatus = "upcoming" | "due" | "repair" | "sealed";
export type ReviewAttempt = {
  sessionId: string;
  /** Eylem tarihi: denemenin yapıldığı yerel gün. */
  date: string;
  finishedAt: string;
  answered: number;
  correct: number;
  unaidedCorrect: number;
  unaidedRatio: number;
  sealed: boolean;
  /** Daha önce mühürlenmemiş bir denemeden sonra gelen onarım denemesi. */
  repair: boolean;
};
export type ReviewOutcome = {
  reviewId: string;
  lessonId: string;
  stage: ReviewStage;
  anchorDate: string;
  originalDueDate: string;
  status: ReviewStatus;
  /** Şimdiki vade: deneme yoksa özgün vade, onarımda son deneme + 1 gün. */
  dueDate: string;
  attempts: ReviewAttempt[];
  sealedDate?: string;
  sealedSessionId?: string;
  /** Son mühürlenmeyen denemede yanlış ya da yardımlı cevaplanan sorular. */
  missedQuestionIds: string[];
  /** Onarım seti: kaçırılanlar ve ikizleri (sıralanmamış, ders sırasıyla). */
  repairQuestionIds: string[];
};
export function unaidedRatio(session: Pick<Session, "responses">): number {
  const n = session.responses.length;
  return n ? session.responses.filter((r) => r.correct && !r.assisted).length / n : 0;
}
export function sealsReview(session: Pick<Session, "responses">): boolean {
  return session.responses.length > 0 && unaidedRatio(session) >= REVIEW_SEAL_RATIO;
}
const chronological = (a: Session, b: Session) =>
  a.date.localeCompare(b.date) || a.finishedAt.localeCompare(b.finishedAt);
function attemptsFrom(sessions: readonly Session[]): ReviewAttempt[] {
  const rows = sessions
    .filter((s) => s.responses.length > 0)
    .sort(chronological);
  const out: ReviewAttempt[] = [];
  for (const s of rows) {
    const unaided = s.responses.filter((r) => r.correct && !r.assisted).length;
    const sealed = sealsReview(s);
    out.push({
      sessionId: s.id,
      date: s.date,
      finishedAt: s.finishedAt,
      answered: s.responses.length,
      correct: s.responses.filter((r) => r.correct).length,
      unaidedCorrect: unaided,
      unaidedRatio: unaided / s.responses.length,
      sealed,
      repair: out.length > 0,
    });
    if (sealed) break;
  }
  return out;
}
function sessionsByReview(state: AppState): Map<string, Session[]> {
  const byId = new Map(state.sessions.map((s) => [s.id, s]));
  const map = new Map<string, Session[]>();
  const add = (reviewId: string, s: Session) => {
    const list = map.get(reviewId) ?? [];
    if (!list.includes(s)) list.push(s);
    map.set(reviewId, list);
  };
  for (const s of state.sessions) if (s.reviewId) add(s.reviewId, s);
  for (const r of state.reviews) {
    const s = r.completedSessionId ? byId.get(r.completedSessionId) : undefined;
    if (s && s.lessonId === r.lessonId) add(r.id, s);
  }
  return map;
}
function repairSet(state: AppState, lesson: Lesson | undefined, failed: Session): { missed: string[]; repair: string[] } {
  const missed = failed.responses.filter((r) => !(r.correct && !r.assisted)).map((r) => r.questionId);
  if (!lesson) return { missed, repair: missed };
  const candidates = lesson.questions.map((q) => ({ id: q.id, skill: q.skill }));
  const solved = solvedIndependentlyBy(state.sessions, state.examSessions, failed.finishedAt);
  const twins: string[] = [];
  for (const q of missed) {
    if (missed.length + twins.length >= REPAIR_MAX_QUESTIONS) break;
    const taken = new Set([...missed, ...twins]);
    const twin =
      pickTwin(candidates, q, new Set([...solved, ...taken])) ??
      pickTwin(candidates, q, taken);
    if (twin) twins.push(twin);
  }
  const wanted = new Set([...missed, ...twins]);
  const ordered = lesson.questions.map((q) => q.id).filter((id) => wanted.has(id));
  return { missed, repair: ordered.slice(0, REPAIR_MAX_QUESTIONS) };
}
function outcomeOf(state: AppState, review: Review, attemptsSessions: readonly Session[], today: string): ReviewOutcome {
  const attempts = attemptsFrom(attemptsSessions);
  const sealed = attempts.find((a) => a.sealed);
  const base = {
    reviewId: review.id,
    lessonId: review.lessonId,
    stage: review.stage,
    anchorDate: review.anchorDate,
    originalDueDate: review.targetDate,
    attempts,
  };
  if (sealed)
    return {
      ...base,
      status: "sealed",
      dueDate: review.targetDate,
      sealedDate: sealed.date,
      sealedSessionId: sealed.sessionId,
      missedQuestionIds: [],
      repairQuestionIds: [],
    };
  const last = attempts.at(-1);
  if (!last)
    return {
      ...base,
      status: today < review.targetDate ? "upcoming" : "due",
      dueDate: review.targetDate,
      missedQuestionIds: [],
      repairQuestionIds: [],
    };
  const failed = attemptsSessions.find((s) => s.id === last.sessionId)!;
  const { missed, repair } = repairSet(state, lessonById(review.lessonId), failed);
  return {
    ...base,
    status: "repair",
    dueDate: addDays(last.date, 1),
    missedQuestionIds: missed,
    repairQuestionIds: repair,
  };
}
/** Tek tekrarın sonuca bağlı durumu (yalnız soru tekrarları). */
export function reviewOutcome(state: AppState, review: Review, today = localDate()): ReviewOutcome {
  return outcomeOf(state, review, sessionsByReview(state).get(review.id) ?? [], today);
}
/** Bütün soru tekrarlarının durumu, tekrar kimliğine göre. */
export function reviewOutcomes(state: AppState, today = localDate()): Map<string, ReviewOutcome> {
  const byReview = sessionsByReview(state);
  return new Map(state.reviews.map((r) => [r.id, outcomeOf(state, r, byReview.get(r.id) ?? [], today)]));
}
function hash(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return h >>> 0;
}
/** Tohumlu, kararlı karıştırma: aynı tohum ve kimlikler her zaman aynı sırayı verir. */
export function seededOrder(ids: readonly string[], seed: string): string[] {
  return [...new Set(ids)]
    .map((id) => ({ id, key: hash(`${seed}:${id}`) }))
    .sort((a, b) => a.key - b.key || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0))
    .map((row) => row.id);
}
export type ReviewQuestionOrder = {
  reviewId: string;
  lessonId: string;
  /** Taslağın questionIds alanına yazılacak sıra; questionCount = uzunluğu. */
  questionIds: string[];
  repair: boolean;
  /** Bu açılışın deneme numarası (1 = ilk deneme). */
  attempt: number;
  seed: string;
};
/**
 * Bir tekrarı açarken soru sırası. İlk deneme bütün seti, onarım yalnız
 * onarım setini verir; ikisi de deneme numarasıyla tohumlu karışır.
 * Şıkların sırası hiç değişmez (kayıttaki selected saklı şık sırasını gösterir).
 * Mühürlenmiş ya da bilinmeyen tekrar için undefined.
 */
export function reviewQuestionOrder(
  state: AppState,
  reviewId: string,
  today = localDate(),
): ReviewQuestionOrder | undefined {
  const review = state.reviews.find((r) => r.id === reviewId);
  const lesson = review ? lessonById(review.lessonId) : undefined;
  if (!review || !lesson || !lesson.questions.length) return undefined;
  const outcome = reviewOutcome(state, review, today);
  if (outcome.status === "sealed") return undefined;
  const attempt = outcome.attempts.length + 1;
  const seed = `${review.id}:${attempt}`;
  const repair = outcome.status === "repair" && outcome.repairQuestionIds.length > 0;
  const ids = repair ? outcome.repairQuestionIds : lesson.questions.map((q) => q.id);
  return { reviewId, lessonId: lesson.id, questionIds: seededOrder(ids, seed), repair, attempt, seed };
}
/** Taslakta gösterilecek soru sırası: questionIds varsa o, yoksa ders sırası. */
export function draftQuestionIds(draft: Pick<Draft, "questionIds">, lesson: Pick<Lesson, "questions">): string[] {
  return draft.questionIds ?? lesson.questions.map((q) => q.id);
}
/** Taslağın şu anki sorusu (questionIds varsa ona göre). */
export function draftQuestion(draft: Pick<Draft, "questionIds" | "index">, lesson: Lesson) {
  if (!draft.questionIds) return lesson.questions[draft.index];
  const id = draft.questionIds[draft.index];
  return lesson.questions.find((q) => q.id === id);
}
export function setTheoryReviewCompletion(
  state: AppState,
  topicId: string,
  stage: ReviewStage,
  completed: boolean,
  day = localDate(),
): AppState {
  if (!studyTopicById(topicId) || !reviewStages.includes(stage))
    throw Error("INVALID_THEORY_REVIEW");
  const anchorDate = completionDates(state, "theory").get(topicId);
  if (!anchorDate || day < addDays(anchorDate, stage - 1))
    throw Error("THEORY_REVIEW_NOT_DUE");
  const same = (r: AppState["theoryReviewCompletions"][number]) =>
    r.topicId === topicId && r.anchorDate === anchorDate && r.stage === stage;
  if (completed && state.theoryReviewCompletions.some(same)) return state;
  return {
    ...state,
    theoryReviewCompletions: completed
      ? [
          ...state.theoryReviewCompletions,
          { topicId, anchorDate, stage, completedDate: day },
        ]
      : state.theoryReviewCompletions.filter((r) => !same(r)),
  };
}
