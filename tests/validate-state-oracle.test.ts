import { describe, expect, it } from "vitest";
import { initialState, stateSchema, type AppState } from "../src/domain/model";
import { lessonById, lessons } from "../src/domain/content";
import { addDays, finishSession } from "../src/domain/scheduler";
import { studyTopicById, studyTopics } from "../src/domain/studyPlan";
import { foundationById, foundationLessons } from "../src/learning/foundations";
import { validateState } from "../src/domain/storage";
import { beginExam, changeExam, examCatalogue, finishExam } from "../src/domain/exams";

// Oracle: validateState exactly as it was before the O(1) indexes (linear
// lesson and question lookups). The new validator must accept and reject the
// same inputs with the same error.
const oracleLessonById = (id: string) => lessons.find((l) => l.id === id);
function oracleValidateState(input: unknown): AppState {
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
    const lesson = oracleLessonById(session.lessonId);
    if (!lesson) throw Error("UNKNOWN_LESSON");
    if (!lesson.questions.length) throw Error("LESSON_HAS_NO_QUESTION_SET");
    const questionIds = new Set<string>();
    for (const r of session.responses) {
      const q = lesson.questions.find((q) => q.id === r.questionId);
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
      !oracleLessonById(review.lessonId) ||
      (review.completedSessionId && !ids.has(review.completedSessionId))
    )
      throw Error("INVALID_REVIEW");
    reviewIds.add(review.id);
  }
  if (state.draft) {
    const d = state.draft;
    const lesson = oracleLessonById(d.lessonId);
    const order = d.questionIds;
    const current = !lesson
      ? undefined
      : order
        ? lesson.questions.find((q) => q.id === order[d.index])
        : lesson.questions[d.index];
    if (
      !lesson ||
      !current ||
      (order &&
        (new Set(order).size !== order.length ||
          order.some((qid) => !lesson.questions.some((q) => q.id === qid)))) ||
      (d.selected !== null && d.selected >= current.options.length) ||
      (!d.checked && (d.helpLevel ?? 0) > 0 && !d.hint) ||
      (d.reviewId && !reviewIds.has(d.reviewId))
    )
      throw Error("INVALID_DRAFT");
    for (const r of d.responses) {
      const q = lesson.questions.find((q) => q.id === r.questionId);
      if (!q || r.selected >= q.options.length || r.correct !== (r.selected === q.answer))
        throw Error("INVALID_DRAFT_RESPONSE");
    }
  }
  return state;
}

const withQuestions = lessons.filter((l) => l.questions.length >= 4);
function base(): AppState {
  let s = initialState();
  for (let i = 0; i < 24; i++) {
    const lesson = withQuestions[(i * 37) % withQuestions.length];
    s = finishSession(s, {
      id: `oracle-${i}`,
      lessonId: lesson.id,
      date: addDays("2026-09-01", i),
      finishedAt: "2026-09-01T10:00:00.000Z",
      responses: lesson.questions.slice(0, 4).map((q, k) => {
        const selected = k === 1 ? (q.answer + 1) % q.options.length : q.answer;
        return {
          questionId: q.id,
          selected,
          correct: selected === q.answer,
          assisted: false,
          confidence: "high" as const,
        };
      }),
      kind: "learn",
      minutes: 15,
      note: "",
    });
  }
  const spec = examCatalogue()[0];
  s = beginExam(s, spec, 1_790_000_000_000, "learning");
  s = changeExam(s, s.examDraft!.id, { type: "answer", index: 0, value: 1 }, 1_790_000_001_000);
  s = finishExam(s, s.examDraft!.id, 1_790_000_100_000);
  const lesson = withQuestions[3];
  const qids = lesson.questions.map((q) => q.id).reverse();
  const q0 = lesson.questions.find((q) => q.id === qids[1])!;
  s.draft = {
    lessonId: lesson.id,
    phase: "practice",
    index: 1,
    responses: [
      {
        questionId: qids[0],
        selected: 0,
        correct: lesson.questions.find((q) => q.id === qids[0])!.answer === 0,
        assisted: false,
        confidence: "low",
      },
    ],
    selected: q0.options.length - 1,
    checked: false,
    hint: true,
    helpLevel: 1,
    confidence: "medium",
    note: "taslak",
    startedAt: 1,
    reviewId: s.reviews[0].id,
    questionIds: qids,
  };
  const topic = studyTopics[0].id;
  s.topicProgress = { [topic]: { theory: "2026-09-02" } };
  s.theoryReviewCompletions = [
    { topicId: topic, anchorDate: "2026-09-02", stage: 3, completedDate: "2026-09-04" },
  ];
  const f = foundationLessons[0];
  s.foundationAttempts = {
    [f.id]: { "0": { selected: f.checks[0].answer, correct: true, date: "2026-09-03" } },
  };
  s.explorations = { lab: { a: 1, b: "x", c: true } };
  return s;
}
type Mutation = [string, (s: AppState) => unknown];
const L = () => withQuestions[3];
const mutations: Mutation[] = [
  ["valid", (s) => s],
  ["legacy locale", (s) => ({ ...s, settings: { ...s.settings, locale: "en" } })],
  ["no draft", (s) => ({ ...s, draft: null })],
  ["draft without order", (s) => ({ ...s, draft: { ...s.draft!, questionIds: undefined, index: 0, selected: 0 } })],
  ["unknown lesson", (s) => ({ ...s, sessions: s.sessions.map((x, i) => (i === 5 ? { ...x, lessonId: "yok-boyle-ders" } : x)) })],
  ["proto lesson id", (s) => ({ ...s, sessions: s.sessions.map((x, i) => (i === 0 ? { ...x, lessonId: "__proto__" } : x)) })],
  ["duplicate session", (s) => ({ ...s, sessions: [...s.sessions, s.sessions[2]] })],
  ["unknown question", (s) => ({ ...s, sessions: s.sessions.map((x, i) => (i === 3 ? { ...x, responses: [{ ...x.responses[0], questionId: "yok" }] } : x)) })],
  ["question of another lesson", (s) => ({ ...s, sessions: s.sessions.map((x, i) => (i === 3 ? { ...x, responses: [s.sessions[4].responses[0]] } : x)) })],
  ["option out of range", (s) => ({ ...s, sessions: s.sessions.map((x, i) => (i === 1 ? { ...x, responses: [{ ...x.responses[0], selected: 10 }] } : x)) })],
  ["wrong correct flag", (s) => ({ ...s, sessions: s.sessions.map((x, i) => (i === 1 ? { ...x, responses: [{ ...x.responses[0], correct: !x.responses[0].correct }] } : x)) })],
  ["duplicate response", (s) => ({ ...s, sessions: s.sessions.map((x, i) => (i === 1 ? { ...x, responses: [x.responses[0], x.responses[0]] } : x)) })],
  ["review unknown origin", (s) => ({ ...s, reviews: s.reviews.map((r, i) => (i === 0 ? { ...r, originSessionId: "yok" } : r)) })],
  ["review unknown lesson", (s) => ({ ...s, reviews: s.reviews.map((r, i) => (i === 0 ? { ...r, lessonId: "yok" } : r)) })],
  ["review duplicate", (s) => ({ ...s, reviews: [...s.reviews, s.reviews[1]] })],
  ["review unknown completion", (s) => ({ ...s, reviews: s.reviews.map((r, i) => (i === 2 ? { ...r, completedSessionId: "yok" } : r)) })],
  ["draft unknown lesson", (s) => ({ ...s, draft: { ...s.draft!, lessonId: "yok" } })],
  ["draft order unknown question", (s) => ({ ...s, draft: { ...s.draft!, questionIds: [...s.draft!.questionIds!, "yok"] } })],
  ["draft order duplicate", (s) => ({ ...s, draft: { ...s.draft!, questionIds: [...s.draft!.questionIds!, s.draft!.questionIds![0]] } })],
  ["draft index beyond order", (s) => ({ ...s, draft: { ...s.draft!, index: s.draft!.questionIds!.length } })],
  ["draft index beyond lesson", (s) => ({ ...s, draft: { ...s.draft!, questionIds: undefined, index: L().questions.length, selected: null } })],
  ["draft selected out of range", (s) => ({ ...s, draft: { ...s.draft!, selected: 9 } })],
  ["draft help without hint", (s) => ({ ...s, draft: { ...s.draft!, hint: false } })],
  ["draft unknown review", (s) => ({ ...s, draft: { ...s.draft!, reviewId: "yok" } })],
  ["draft response unknown question", (s) => ({ ...s, draft: { ...s.draft!, responses: [{ ...s.draft!.responses[0], questionId: "yok" }] } })],
  ["draft response wrong flag", (s) => ({ ...s, draft: { ...s.draft!, responses: [{ ...s.draft!.responses[0], correct: !s.draft!.responses[0].correct }] } })],
  ["draft response option range", (s) => ({ ...s, draft: { ...s.draft!, responses: [{ ...s.draft!.responses[0], selected: 10 }] } })],
  ["unknown study topic", (s) => ({ ...s, topicProgress: { yok: { theory: "2026-09-02" } } })],
  ["theory review early", (s) => ({ ...s, theoryReviewCompletions: [{ ...s.theoryReviewCompletions[0], completedDate: "2026-09-03" }] })],
  ["theory review duplicate", (s) => ({ ...s, theoryReviewCompletions: [s.theoryReviewCompletions[0], s.theoryReviewCompletions[0]] })],
  ["unknown foundation", (s) => ({ ...s, foundationAttempts: { yok: {} } })],
  ["foundation wrong flag", (s) => {
    const [id, a] = Object.entries(s.foundationAttempts)[0];
    return { ...s, foundationAttempts: { [id]: { "0": { ...a["0"], correct: false } } } };
  }],
  ["exam completed twice", (s) => ({ ...s, examDraft: s.examSessions[0] })],
  ["schema: bad date", (s) => ({ ...s, settings: { ...s.settings, blockedDates: ["2026-02-31"] } })],
  ["schema: version 2", (s) => ({ ...s, version: 2 })],
  ["schema: exploration too long", (s) => ({ ...s, explorations: { lab: { a: "x".repeat(129) } } })],
  ["not an object", () => "{}"],
  ["null", () => null],
];

function outcome(fn: () => AppState) {
  try {
    return { ok: true as const, value: fn() };
  } catch (error) {
    return { ok: false as const, error: String(error) };
  }
}

describe("validateState with O(1) lookups matches the previous validator", () => {
  it.each(mutations)("%s", (_, mutate) => {
    const input = mutate(base());
    const expected = outcome(() => oracleValidateState(structuredClone(input)));
    const actual = outcome(() => validateState(structuredClone(input)));
    expect(actual).toEqual(expected);
  });
  it("the valid corpus entry really is valid and invalid ones really fail", () => {
    expect(() => validateState(base())).not.toThrow();
    expect(() => validateState(mutations[4][1](base()))).toThrow("UNKNOWN_LESSON");
  });
  it("lessonById returns exactly what lessons.find returns", () => {
    for (const l of lessons) expect(lessonById(l.id)).toBe(oracleLessonById(l.id));
    for (const id of ["", "yok", "__proto__", "constructor", "toString"])
      expect(lessonById(id)).toBe(oracleLessonById(id));
  });
});
