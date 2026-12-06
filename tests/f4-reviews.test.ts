import { describe, expect, it } from "vitest";
import { initialState, type AppState, type Response, type Session } from "../src/domain/model";
import { lessonById } from "../src/domain/content";
import { earnsXp, finishSession, undoSession, xp } from "../src/domain/scheduler";
import {
  REVIEW_SEAL_RATIO,
  draftQuestion,
  draftQuestionIds,
  learningReviewPlan,
  performanceReviewPlan,
  reviewOutcome,
  reviewOutcomes,
  reviewQuestionOrder,
  seededOrder,
} from "../src/domain/learningReviews";
import { validateState } from "../src/domain/storage";

const LESSON = "tyt-geo-temel-acilar-031";
const lesson = lessonById(LESSON)!;
type Mark = "ok" | "wrong" | "help";
const respond = (ids: readonly string[], marks: readonly Mark[]): Response[] =>
  ids.map((id, i) => {
    const q = lesson.questions.find((x) => x.id === id)!;
    const m = marks[i] ?? "ok";
    const selected = m === "wrong" ? (q.answer + 1) % q.options.length : q.answer;
    return { questionId: id, selected, correct: m !== "wrong", assisted: m === "help", confidence: "medium" };
  });
const all = lesson.questions.map((q) => q.id);
const score = (okCount: number, total = all.length): Mark[] =>
  Array.from({ length: total }, (_, i) => (i < okCount ? "ok" : "wrong"));
const session = (id: string, date: string, marks: Mark[], extra: Partial<Session> = {}, ids = all): Session => ({
  id,
  lessonId: LESSON,
  date,
  finishedAt: `${date}T12:00:00.000Z`,
  kind: "learn",
  minutes: 10,
  note: "",
  questionCount: ids.length,
  responses: respond(ids, marks),
  ...extra,
});
const learned = (marks = score(10)) => finishSession(initialState(), session("s1", "2026-11-01", marks));
const review = (s: AppState, stage: 3 | 7 | 21) => s.reviews.find((r) => r.stage === stage)!;
const attempt = (s: AppState, id: string, date: string, marks: Mark[], stage: 3 | 7 | 21 = 3, ids = all) =>
  finishSession(s, session(id, date, marks, { kind: "review", reviewId: review(s, stage).id }, ids));

describe("F4 XP rule: at least half of the answers correct", () => {
  it("grants at exactly half, refuses below half and on empty sessions", () => {
    expect(earnsXp({ responses: respond(all, score(5)) })).toBe(true);
    expect(earnsXp({ responses: respond(all, score(4)) })).toBe(false);
    expect(earnsXp({ responses: respond(all.slice(0, 3), score(2, 3)) })).toBe(true);
    expect(earnsXp({ responses: respond(all.slice(0, 3), score(1, 3)) })).toBe(false);
    expect(earnsXp({ responses: [] })).toBe(false);
    // Assisted correct answers count as correct (the rule is about correctness).
    expect(earnsXp({ responses: respond(all.slice(0, 2), ["help", "wrong"]) })).toBe(true);
  });
  it("an all-wrong learn session earns nothing; a later half-right retry earns the lesson's 25 once", () => {
    const zero = learned(score(0));
    expect(xp(zero)).toBe(0);
    expect(zero.reviews).toHaveLength(3); // the calendar still starts on the day studied
    const retry = finishSession(zero, session("s2", "2026-11-02", score(5)));
    expect(xp(retry)).toBe(25);
    expect(xp(finishSession(retry, session("s3", "2026-11-03", score(10))))).toBe(25);
  });
  it("review XP is 10 per review only when an attempt (first or repair) is at least half right", () => {
    const s = learned();
    const failed = attempt(s, "r1", "2026-11-03", score(4));
    expect(xp(failed)).toBe(25);
    const repaired = attempt(failed, "r2", "2026-11-04", score(5));
    expect(xp(repaired)).toBe(35);
    const again = attempt(repaired, "r3", "2026-11-05", score(10));
    expect(xp(again)).toBe(35); // no farming: one reward per review
    expect(xp(undoSession(again, "r2"))).toBe(35); // r3 still qualifies
    expect(xp(undoSession(undoSession(again, "r2"), "r3"))).toBe(25);
  });
});

describe("F4 performance-aware reviews on the fixed 3/7/21 calendar", () => {
  it("keeps day 1 = the studied day and +2/+6/+20 original targets", () => {
    const s = learned();
    expect(s.reviews.map((r) => [r.stage, r.targetDate])).toEqual([
      [3, "2026-11-03"],
      [7, "2026-11-07"],
      [21, "2026-11-21"],
    ]);
    const o = reviewOutcomes(s, "2026-11-02");
    expect([...o.values()].map((x) => x.status)).toEqual(["upcoming", "upcoming", "upcoming"]);
    expect(reviewOutcome(s, review(s, 3), "2026-11-03").status).toBe("due");
    expect(reviewOutcome(s, review(s, 3), "2026-11-03").dueDate).toBe("2026-11-03");
  });
  it(`seals at ≥ ${REVIEW_SEAL_RATIO * 100}% unaided (7/10) and not at 6/10; help never seals`, () => {
    const s = learned();
    const sealed = reviewOutcome(attempt(s, "r1", "2026-11-03", score(7)), review(s, 3), "2026-11-03");
    expect(sealed.status).toBe("sealed");
    expect(sealed.sealedDate).toBe("2026-11-03");
    expect(sealed.sealedSessionId).toBe("r1");
    expect(reviewOutcome(attempt(s, "r1", "2026-11-03", score(6)), review(s, 3)).status).toBe("repair");
    const helped: Mark[] = Array(10).fill("help");
    expect(reviewOutcome(attempt(s, "r1", "2026-11-03", helped), review(s, 3)).status).toBe("repair");
  });
  it("a 0/10 review becomes a next-day repair of the missed questions; later stages keep their dates", () => {
    const s = attempt(learned(), "r1", "2026-11-04", score(0));
    const o = reviewOutcome(s, review(s, 3), "2026-11-04");
    expect(o.status).toBe("repair");
    expect(o.originalDueDate).toBe("2026-11-03");
    expect(o.attempts.map((a) => [a.date, a.unaidedCorrect, a.sealed])).toEqual([["2026-11-04", 0, false]]);
    expect(o.dueDate).toBe("2026-11-05");
    expect(o.missedQuestionIds).toEqual(all);
    expect(o.repairQuestionIds.sort()).toEqual([...all].sort());
    expect(review(s, 7).targetDate).toBe("2026-11-07");
    expect(review(s, 21).targetDate).toBe("2026-11-21");
    expect(reviewOutcome(s, review(s, 7), "2026-11-05").status).toBe("upcoming");
    // Stored record: first attempt still linked (storage semantics unchanged).
    expect(review(s, 3).completedSessionId).toBe("r1");
    expect(() => validateState(s)).not.toThrow();
  });
  it("repair = missed questions plus twins, sealed by a good repair attempt", () => {
    const marks: Mark[] = ["wrong", "ok", "ok", "help", "ok", "wrong", "ok", "ok", "wrong", "wrong"];
    const s = attempt(learned(), "r1", "2026-11-03", marks);
    const o = reviewOutcome(s, review(s, 3), "2026-11-03");
    const missed = [all[0], all[3], all[5], all[8], all[9]];
    expect(o.missedQuestionIds).toEqual(missed);
    for (const id of missed) expect(o.repairQuestionIds).toContain(id);
    expect(o.repairQuestionIds.length).toBeGreaterThan(missed.length); // twins added
    expect(new Set(o.repairQuestionIds).size).toBe(o.repairQuestionIds.length);
    const order = reviewQuestionOrder(s, review(s, 3).id, "2026-11-04")!;
    expect(order.repair).toBe(true);
    expect(order.attempt).toBe(2);
    expect([...order.questionIds].sort()).toEqual([...o.repairQuestionIds].sort());
    const repaired = attempt(s, "r2", "2026-11-04", score(order.questionIds.length, order.questionIds.length), 3, order.questionIds);
    expect(() => validateState(repaired)).not.toThrow();
    const after = reviewOutcome(repaired, review(s, 3), "2026-11-04");
    expect(after.status).toBe("sealed");
    expect(after.sealedDate).toBe("2026-11-04");
    expect(after.originalDueDate).toBe("2026-11-03");
    expect(after.attempts.map((a) => a.repair)).toEqual([false, true]);
    expect(reviewQuestionOrder(repaired, review(s, 3).id)).toBeUndefined();
  });
  it("a failed repair opens another next-day repair from that attempt's misses", () => {
    let s = attempt(learned(), "r1", "2026-11-03", score(0));
    const order = reviewQuestionOrder(s, review(s, 3).id, "2026-11-04")!;
    const ids = order.questionIds.slice(0, 4);
    s = attempt(s, "r2", "2026-11-06", ["ok", "wrong", "wrong", "wrong"], 3, ids);
    const o = reviewOutcome(s, review(s, 3), "2026-11-06");
    expect(o.status).toBe("repair");
    expect(o.dueDate).toBe("2026-11-07");
    expect(o.missedQuestionIds).toEqual(ids.slice(1));
  });
  it("old saves: a stored completedSessionId pointing to a failed attempt is read as repair without migration", () => {
    const s = learned();
    const legacy: AppState = {
      ...s,
      sessions: [...s.sessions, { ...session("old", "2026-11-03", score(2), { kind: "review" }) }],
      reviews: s.reviews.map((r) => (r.stage === 3 ? { ...r, completedSessionId: "old" } : r)),
    };
    const parsed = validateState(JSON.parse(JSON.stringify(legacy)));
    expect(reviewOutcome(parsed, review(parsed, 3)).status).toBe("repair");
    // The legacy plan keeps the stored meaning; the performance plan re-opens it.
    expect(learningReviewPlan(parsed, "2026-11-04").find((r) => r.stage === 3 && r.kind === "questions")!.completedDate).toBe("2026-11-03");
    const perf = performanceReviewPlan(parsed, "2026-11-04").find((r) => r.stage === 3 && r.kind === "questions")!;
    expect(perf.completedDate).toBeUndefined();
    expect(perf.status).toBe("repair");
    expect(perf.dueDate).toBe("2026-11-04");
    expect(perf.originalDueDate).toBe("2026-11-03");
    expect(perf.scheduled).toBe("2026-11-04");
  });
  it("attempts without answers are ignored (no evidence)", () => {
    const s = learned();
    const empty = finishSession(s, { ...session("r0", "2026-11-03", []), responses: [], kind: "review", reviewId: review(s, 3).id });
    expect(reviewOutcome(empty, review(s, 3), "2026-11-03").status).toBe("due");
    expect(xp(empty)).toBe(25);
  });
  it("performance plan schedules a repair the day after the attempt, not on the original date", () => {
    const s = attempt(learned(), "r1", "2026-11-03", score(3));
    const plan = performanceReviewPlan(s, "2026-11-03");
    const row = plan.find((r) => r.kind === "questions" && r.stage === 3)!;
    expect(row.scheduled).toBe("2026-11-04");
    expect(row.targetDate).toBe("2026-11-03");
    expect(row.repairQuestionIds?.length).toBeGreaterThan(0);
    // Theory entries and later stages are untouched.
    expect(plan.find((r) => r.kind === "questions" && r.stage === 7)!.dueDate).toBe("2026-11-07");
  });
  it("undo of the first attempt re-links the review to the remaining repair attempt", () => {
    let s = attempt(learned(), "r1", "2026-11-03", score(0));
    s = attempt(s, "r2", "2026-11-04", score(10));
    const undone = undoSession(s, "r1");
    expect(review(undone, 3).completedSessionId).toBe("r2");
    expect(() => validateState(undone)).not.toThrow();
    expect(reviewOutcome(undone, review(undone, 3)).status).toBe("sealed");
  });
});

describe("F4 deterministic review order (options never move)", () => {
  it("is stable per attempt, differs between attempts and covers the full set", () => {
    const s = learned();
    const a = reviewQuestionOrder(s, review(s, 3).id, "2026-11-03")!;
    expect(a).toEqual(reviewQuestionOrder(s, review(s, 3).id, "2026-11-03"));
    expect(a.repair).toBe(false);
    expect(a.attempt).toBe(1);
    expect([...a.questionIds].sort()).toEqual([...all].sort());
    expect(a.questionIds).not.toEqual(all);
    expect(seededOrder(all, "x:1")).not.toEqual(seededOrder(all, "x:2"));
    expect(seededOrder(all, "x:1")).toEqual(seededOrder([...all].reverse(), "x:1"));
    expect(reviewQuestionOrder(s, "missing")).toBeUndefined();
  });
  it("drafts may carry questionIds; old drafts without them keep the lesson order", () => {
    const s = learned();
    const order = reviewQuestionOrder(s, review(s, 3).id, "2026-11-03")!;
    const draft = {
      lessonId: LESSON,
      phase: "practice" as const,
      index: 1,
      questionCount: order.questionIds.length,
      responses: respond([order.questionIds[0]], ["ok"]),
      selected: null,
      checked: false,
      hint: false,
      confidence: "medium" as const,
      note: "",
      startedAt: 1,
      reviewId: review(s, 3).id,
      questionIds: order.questionIds,
    };
    const saved = validateState({ ...s, draft });
    expect(saved.draft?.questionIds).toEqual(order.questionIds);
    expect(draftQuestion(saved.draft!, lesson)?.id).toBe(order.questionIds[1]);
    expect(draftQuestionIds(saved.draft!, lesson)).toEqual(order.questionIds);
    const { questionIds: _omit, ...legacy } = draft;
    void _omit;
    const old = validateState({ ...s, draft: legacy });
    expect(old.draft?.questionIds).toBeUndefined();
    expect(draftQuestion(old.draft!, lesson)?.id).toBe(all[1]);
    expect(() => validateState({ ...s, draft: { ...draft, questionIds: ["nope"] } })).toThrow();
    expect(() => validateState({ ...s, draft: { ...draft, questionIds: [all[0], all[0]] } })).toThrow();
    expect(() => validateState({ ...s, draft: { ...draft, index: order.questionIds.length } })).toThrow();
  });
});
