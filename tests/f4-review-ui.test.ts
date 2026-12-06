import { describe, expect, it } from "vitest";
import { initialState, type AppState, type Response, type Session } from "../src/domain/model";
import { lessonById } from "../src/domain/content";
import { finishSession } from "../src/domain/scheduler";
import { evaluateTrophies, TROPHIES } from "../src/domain/achievements";
import { weekSummary } from "../src/domain/weeklyReport";
import { topicResults, lessonTopic } from "../src/domain/studyPlan";
import { reviewOutcome, reviewQuestionOrder } from "../src/domain/learningReviews";
import { reviewResult, sessionXp, trophiesRaisedBy } from "../src/domain/sessionResult";
import { smartReasons } from "../src/components/SmartSession";

const LESSON = "tyt-geo-temel-acilar-031";
const lesson = lessonById(LESSON)!;
const all = lesson.questions.map((q) => q.id);
type Mark = "ok" | "wrong" | "help";
const respond = (ids: readonly string[], marks: readonly Mark[]): Response[] =>
  ids.map((id, i) => {
    const q = lesson.questions.find((x) => x.id === id)!;
    const m = marks[i] ?? "ok";
    return {
      questionId: id,
      selected: m === "wrong" ? (q.answer + 1) % q.options.length : q.answer,
      correct: m !== "wrong",
      assisted: m === "help",
      confidence: "medium",
    };
  });
const score = (ok: number, total = all.length): Mark[] => Array.from({ length: total }, (_, i) => (i < ok ? "ok" : "wrong"));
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
const learned = () => finishSession(initialState(), session("s1", "2026-11-01", score(10)));
const reviewOf = (s: AppState, stage: 3 | 7 | 21) => s.reviews.find((r) => r.stage === stage)!;
const attempt = (s: AppState, id: string, date: string, marks: Mark[], stage: 3 | 7 | 21 = 3, ids = all) =>
  finishSession(s, session(id, date, marks, { kind: "review", reviewId: reviewOf(s, stage).id }, ids));
const subjectOf = (id: string) => lessonById(id)?.subjectId;
const tier = (s: AppState, id: string) => evaluateTrophies(s, subjectOf).find((t) => t.id === id)!;

describe("F4 session result data", () => {
  it("a failed review result names the repair date, missed count and keeps later stages on their original dates", () => {
    const failed = attempt(learned(), "r1", "2026-11-03", score(3));
    const s = failed.sessions.find((x) => x.id === "r1")!;
    const result = reviewResult(failed, s, "2026-11-03")!;
    expect(result.kind).toBe("repair");
    if (result.kind !== "repair") return;
    expect(result.repairDate).toBe("2026-11-04");
    expect(result.missed).toBe(all.length - 3);
    expect(result.repairCount).toBeLessThanOrEqual(12);
    expect(result.later.map((l) => [l.stage, l.originalDueDate])).toEqual([
      [7, "2026-11-07"],
      [21, "2026-11-21"],
    ]);
  });
  it("a passed repair seals; the failed first attempt then reads as superseded", () => {
    const failed = attempt(learned(), "r1", "2026-11-03", score(3));
    const order = reviewQuestionOrder(failed, reviewOf(failed, 3).id, "2026-11-04")!;
    expect(order.repair).toBe(true);
    const sealed = attempt(failed, "r2", "2026-11-04", order.questionIds.map(() => "ok"), 3, order.questionIds);
    const r2 = sealed.sessions.find((x) => x.id === "r2")!;
    expect(reviewResult(sealed, r2, "2026-11-04")?.kind).toBe("sealed");
    const r1 = sealed.sessions.find((x) => x.id === "r1")!;
    expect(reviewResult(sealed, r1, "2026-11-04")?.kind).toBe("superseded");
    expect(reviewOutcome(sealed, reviewOf(sealed, 7), "2026-11-04").originalDueDate).toBe("2026-11-07");
  });
  it("XP shown is what this session actually earned, with the reason when none", () => {
    const s = learned();
    expect(sessionXp(s, s.sessions[0])).toMatchObject({ earned: 25, reason: "earned" });
    const failed = attempt(s, "r1", "2026-11-03", score(4));
    expect(sessionXp(failed, failed.sessions[1])).toMatchObject({ earned: 0, reason: "below-half", correct: 4, answered: 10 });
    const again = finishSession(failed, session("s2", "2026-11-05", score(10)));
    expect(sessionXp(again, again.sessions[2])).toMatchObject({ earned: 0, reason: "already" });
    // An old result keeps showing what it earned at its own time.
    expect(sessionXp(again, again.sessions[0]).earned).toBe(25);
  });
  it("lists only the trophies whose tier this session raised", () => {
    const s = learned();
    const raised = trophiesRaisedBy(s, s.sessions[0], subjectOf).map((t) => t.id);
    expect(raised).toContain("ders:tyt-geometri");
    const again = finishSession(s, session("s2", "2026-11-02", score(10)));
    expect(trophiesRaisedBy(again, again.sessions[1], subjectOf).map((t) => t.id)).not.toContain("ders:tyt-geometri");
  });
});

describe("F4 trophies, weekly report and topic results read review outcomes", () => {
  it("a 0/10 review is not a recall trophy; a later passed repair is", () => {
    const failed = attempt(learned(), "r1", "2026-11-03", score(0));
    expect(tier(failed, "tekrar-dongusu").value).toBe(0);
    const order = reviewQuestionOrder(failed, reviewOf(failed, 3).id, "2026-11-04")!;
    const sealed = attempt(failed, "r2", "2026-11-04", order.questionIds.map(() => "ok"), 3, order.questionIds);
    expect(tier(sealed, "tekrar-dongusu").value).toBe(1);
  });
  it("the 21-day seal needs a sealing attempt with at least 80 % unaided; earlier first-attempt seals stay", () => {
    let s = learned();
    s = attempt(s, "r21", "2026-11-21", score(8), 21);
    expect(tier(s, "altin-bellek").value).toBe(1);
    let low = learned();
    low = attempt(low, "r21", "2026-11-21", score(7), 21); // seals at 70 %, not gold memory
    expect(tier(low, "altin-bellek").value).toBe(0);
    expect(TROPHIES.find((t) => t.id === "tekrar-dongusu")!.goal).not.toMatch(/tamamla/);
  });
  it("weekly report counts a review in the week it sealed, and an unsealed attempt as waiting", () => {
    const failed = attempt(learned(), "r1", "2026-11-03", score(2));
    const week = weekSummary(failed, "2026-11-02", subjectOf);
    expect(week.reviews).toBe(0);
    expect(week.repairsOpen).toBe(1);
    const order = reviewQuestionOrder(failed, reviewOf(failed, 3).id, "2026-11-04")!;
    const sealed = attempt(failed, "r2", "2026-11-04", order.questionIds.map(() => "ok"), 3, order.questionIds);
    const after = weekSummary(sealed, "2026-11-02", subjectOf);
    expect(after.reviews).toBe(1);
    expect(after.repairsOpen).toBe(0);
  });
  it("topic results never treat a short repair set as the last full attempt", () => {
    const failed = attempt(learned(), "r1", "2026-11-03", score(2));
    const order = reviewQuestionOrder(failed, reviewOf(failed, 3).id, "2026-11-04")!;
    const sealed = attempt(failed, "r2", "2026-11-04", order.questionIds.map(() => "ok"), 3, order.questionIds);
    expect(topicResults(sealed).get(lessonTopic[LESSON])?.id).toBe("r1");
  });
});

describe("F4 smart session reasons", () => {
  it("marks an open mistake first, then the topic's mastery reason", () => {
    const s = finishSession(initialState(), session("s1", "2026-11-01", score(3)));
    const items = [all[9], all[0]].map((id) => ({ id, lessonId: LESSON }));
    const reasons = smartReasons(s, items, "2026-11-02");
    expect(reasons[0]).toBe("open-mistake");
    expect(["confident-wrong", "low-accuracy", "not-independent", "fading", "mix"]).toContain(reasons[1]);
  });
});
