import { describe, expect, it } from "vitest";
import { initialState, type AppState, type Response, type Session } from "../src/domain/model";
import { lessonById } from "../src/domain/content";
import { finishSession } from "../src/domain/scheduler";
import { setTopicCompletion, studyPlan, studyTopics } from "../src/domain/studyPlan";
import {
  REVIEW_MINUTES,
  capacityPlan,
  dailyPack,
  minutesUsedOn,
  remainingTopics,
  repairMinutes,
  topicEstimate,
} from "../src/domain/planCapacity";

const LESSON = "tyt-geo-temel-acilar-031";
const TOPIC = "topic-tyt-geo-temel-acilar-031";
const lesson = lessonById(LESSON)!;
const responses = (okCount: number): Response[] =>
  lesson.questions.map((q, i) => ({
    questionId: q.id,
    selected: i < okCount ? q.answer : (q.answer + 1) % q.options.length,
    correct: i < okCount,
    assisted: false,
    confidence: "medium",
  }));
const sess = (id: string, date: string, okCount: number, extra: Partial<Session> = {}): Session => ({
  id,
  lessonId: LESSON,
  date,
  finishedAt: `${date}T12:00:00.000Z`,
  kind: "learn",
  minutes: 10,
  note: "",
  questionCount: lesson.questions.length,
  responses: responses(okCount),
  ...extra,
});
const markAllDone = (s: AppState, except: string[] = []) => {
  const progress: AppState["topicProgress"] = {};
  const theoryReviewCompletions: AppState["theoryReviewCompletions"] = [];
  for (const t of studyTopics)
    if (!except.includes(t.id)) {
      progress[t.id] = { theory: "2026-01-01", questions: "2026-01-01" };
      for (const stage of [3, 7, 21] as const)
        theoryReviewCompletions.push({ topicId: t.id, anchorDate: "2026-01-01", stage, completedDate: "2026-01-25" });
    }
  // Done topics have their theory recalls completed, so no stale backlog.
  return { ...s, topicProgress: progress, theoryReviewCompletions };
};
const TODAY = "2026-12-05";

describe("F4 topic estimates and the real cursor", () => {
  it("estimates from lesson minutes and splits theory/question parts", () => {
    const e = topicEstimate(TOPIC);
    expect(e.total).toBe(lesson.minutes);
    expect(e.theory + e.questions).toBe(e.total);
    expect(e.lessonIds).toEqual([LESSON]);
    const all = remainingTopics(initialState());
    expect(all).toHaveLength(studyTopics.length);
    expect(all[0].topicId).toBe(studyTopics[0].id);
    const half = setTopicCompletion(initialState(), studyTopics[0].id, "theory", true, "2026-12-01");
    const first = remainingTopics(half)[0];
    expect(first.part).toBe("questions");
    expect(first.reviewUnits).toBe(topicEstimate(first.topicId).lessonIds.length);
  });
});

describe("F4 capacity plan", () => {
  it("default profile (514 topics, 90 min/day) honestly reports it cannot meet 28 Şubat 2027", () => {
    const plan = capacityPlan(initialState(), TODAY);
    expect(plan.deadline).toBe("2027-02-28");
    expect(plan.dailyMinutes).toBe(90);
    expect(plan.status).toBe("over-capacity");
    expect(plan.feasible).toBe(false);
    expect(plan.finishDate === null || plan.finishDate > plan.deadline).toBe(true);
    expect(plan.requiredDailyMinutes === null || plan.requiredDailyMinutes > 90).toBe(true);
    expect(plan.message).toMatch(/yetmez/);
    // Every day stays within its budget unless a single oversized topic starts.
    for (const d of plan.days)
      if (!d.overflow) expect(d.reviewMinutes + d.repairMinutes + d.newMinutes).toBeLessThanOrEqual(d.budget);
    // Reviews come first: projected day-3 reviews appear two days after a topic starts.
    const firstTopicDay = plan.days.find((d) => d.topics.length)!;
    const plus2 = plan.days.find((d) => d.date === "2026-12-07")!;
    expect(firstTopicDay.date).toBe(TODAY);
    expect(plus2.reviewMinutes).toBeGreaterThanOrEqual(REVIEW_MINUTES);
  });
  it("a small remaining load is on track and the required minutes are not more than needed", () => {
    const s = markAllDone(initialState(), [TOPIC]);
    const plan = capacityPlan(s, TODAY);
    expect(plan.remainingTopics).toBe(1);
    expect(plan.status).toBe("on-track");
    expect(plan.finishDate).toBe(TODAY);
    expect(plan.requiredDailyMinutes).not.toBeNull();
    expect(plan.requiredDailyMinutes!).toBeLessThanOrEqual(90);
    expect(plan.message).toMatch(/başlar/);
  });
  it("complete when nothing remains; unavailable when every weekday is closed", () => {
    const done = capacityPlan(markAllDone(initialState()), TODAY);
    expect(done.status).toBe("complete");
    expect(done.requiredDailyMinutes).toBe(0);
    const closed = initialState();
    closed.settings.blockedWeekdays = [0, 1, 2, 3, 4, 5, 6];
    const plan = capacityPlan(closed, TODAY, { horizonDays: 30 });
    expect(plan.status).toBe("unavailable");
    expect(plan.days.every((d) => d.budget === 0 && !d.topics.length)).toBe(true);
  });
  it("no debt: missed days are not doubled; the plan restarts from today and the real cursor", () => {
    const s = markAllDone(initialState(), studyTopics.slice(0, 20).map((t) => t.id));
    const a = capacityPlan(s, "2026-12-05", { horizonDays: 60 });
    const b = capacityPlan(s, "2026-12-15", { horizonDays: 60 });
    expect(b.days[0].date).toBe("2026-12-15");
    expect(b.days[0].newMinutes).toBe(a.days[0].newMinutes);
    expect(b.days[0].topics.map((t) => t.topicId)).toEqual(a.days[0].topics.map((t) => t.topicId));
  });
  it("today's finished work uses today's budget; closed days get zero", () => {
    const s = finishSession(markAllDone(initialState(), [TOPIC, studyTopics[1].id]), sess("s1", TODAY, 10));
    expect(minutesUsedOn(s, TODAY)).toBe(lesson.minutes);
    const plan = capacityPlan(s, TODAY);
    expect(plan.usedToday).toBe(lesson.minutes);
    expect(plan.days[0].budget).toBe(Math.max(0, 90 - lesson.minutes));
    const closed = { ...s, settings: { ...s.settings, blockedDates: ["2026-12-06"] } };
    expect(capacityPlan(closed, TODAY).days[1]).toMatchObject({ date: "2026-12-06", blocked: true, budget: 0 });
  });
  it("more daily minutes never finish later (monotonic) and the legacy studyPlan API is unchanged", () => {
    const s = markAllDone(initialState(), studyTopics.slice(0, 40).map((t) => t.id));
    const slow = capacityPlan({ ...s, settings: { ...s.settings, dailyMinutes: 60 } }, TODAY);
    const fast = capacityPlan({ ...s, settings: { ...s.settings, dailyMinutes: 240 } }, TODAY);
    expect(fast.finishDate! <= slow.finishDate!).toBe(true);
    expect(studyPlan(initialState(), "theory", TODAY).remaining).toBe(studyTopics.length);
  });
});

describe("F4 dailyPack (bugünün paketi)", () => {
  it("empty profile: only the next new topic(s) within 90 minutes", () => {
    const pack = dailyPack(initialState(), TODAY);
    expect(pack.blocked).toBe(false);
    expect(pack.items.length).toBeGreaterThan(0);
    expect(pack.items.every((i) => i.kind === "topic")).toBe(true);
    expect(pack.items[0].topicId).toBe(studyTopics[0].id);
    if (!pack.items.some((i) => i.overflow)) expect(pack.minutes).toBeLessThanOrEqual(90);
  });
  it("orders due reviews → repairs → mistakes → new topic, with original due dates", () => {
    let s = finishSession(markAllDone(initialState(), [TOPIC, studyTopics[0].id]), sess("s1", "2026-11-01", 10));
    // stage 3 failed → repair; stage 7 due (overdue); theory recalls due.
    s = finishSession(s, sess("r1", "2026-11-03", 2, { kind: "review", reviewId: s.reviews[0].id }));
    s.settings.dailyMinutes = 600;
    const pack = dailyPack(s, "2026-11-08");
    const kinds = pack.items.map((i) => i.kind);
    const firstRepair = kinds.indexOf("repair");
    expect(kinds.lastIndexOf("review")).toBeLessThan(firstRepair);
    // Every open mistake of this set is already in the review repair: no duplicate bundle.
    expect(kinds).not.toContain("mistakes");
    expect(pack.openMistakes).toBe(0);
    expect(kinds.at(-1)).toBe("topic");
    const repair = pack.items[firstRepair];
    expect(repair.reviewId).toBe(s.reviews[0].id);
    expect(repair.originalDueDate).toBe("2026-11-03");
    expect(repair.dueDate).toBe("2026-11-04");
    expect(repair.minutes).toBe(repairMinutes(repair.questionIds!.length));
    const stage7 = pack.items.find((i) => i.kind === "review" && i.reviewKind === "questions")!;
    expect(stage7).toMatchObject({ stage: 7, originalDueDate: "2026-11-07", overdue: true });
    // Mistakes already in the review repair are not repeated in the mistakes bundle.
    const bundle = pack.items.find((i) => i.kind === "mistakes");
    for (const id of bundle?.questionIds ?? []) expect(repair.questionIds).not.toContain(id);
  });
  it("open mistakes outside review repairs form one capped bundle before new topics", () => {
    const s = finishSession(markAllDone(initialState(), [TOPIC, studyTopics[0].id]), sess("s1", "2026-11-01", 3));
    const pack = dailyPack(s, "2026-11-02");
    expect(pack.items.map((i) => i.kind)).toEqual(["mistakes", "topic"]);
    expect(pack.items[0].questionIds).toHaveLength(5);
    expect(pack.items[0].minutes).toBe(10);
    expect(pack.openMistakes).toBe(7);
  });
  it("a tight budget defers reviews instead of overloading the day", () => {
    let s = finishSession(markAllDone(initialState(), [TOPIC]), sess("s1", "2026-11-01", 10));
    s = { ...s, settings: { ...s.settings, dailyMinutes: 10 } };
    const pack = dailyPack(s, "2026-11-30");
    expect(pack.minutes).toBeLessThanOrEqual(10);
    expect(pack.deferredReviews).toBeGreaterThan(0);
    const blocked = dailyPack({ ...s, settings: { ...s.settings, blockedDates: ["2026-11-30"] } }, "2026-11-30");
    expect(blocked).toMatchObject({ blocked: true, budget: 0, items: [] });
  });
});
