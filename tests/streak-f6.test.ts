import { describe, expect, it } from "vitest";
import { initialState, type AppState, type Response, type Session } from "../src/domain/model";
import { lessonById } from "../src/domain/content";
import { addDays, finishSession, xp } from "../src/domain/scheduler";
import { evaluateTrophies } from "../src/domain/achievements";
import {
  MAX_PROTECTIONS,
  REPAIRS_PER_PROTECTION,
  evidenceDays,
  permanentRepairDays,
  streak,
} from "../src/domain/streak";
import { LEVEL_STEP, levelOf, levelStart } from "../src/domain/levels";
import { AION_LINES, aionLine, aionSituation, mistakesRepairedOn, todayPlan, tomorrowPack } from "../src/domain/todayPack";

const noTwin = () => undefined;
type Mark = "ok" | "wrong" | "help";
const res = (questionId: string, mark: Mark): Response => ({
  questionId,
  selected: mark === "wrong" ? 1 : 0,
  correct: mark !== "wrong",
  assisted: mark === "help",
  confidence: "medium",
});
let n = 0;
const sess = (date: string, rows: [string, Mark][], extra: Partial<Session> = {}): Session => ({
  id: `s${++n}`,
  lessonId: "x",
  date,
  finishedAt: `${date}T${String(10 + (n % 10)).padStart(2, "0")}:00:00.000Z`,
  kind: "learn",
  minutes: 5,
  note: "",
  responses: rows.map(([q, m]) => res(q, m)),
  ...extra,
});
const withSessions = (sessions: Session[], patch: Partial<AppState["settings"]> = {}): AppState => {
  const s = initialState();
  return { ...s, sessions, settings: { ...s.settings, ...patch } };
};
const ok = (date: string) => sess(date, [["q", "ok"]]);
const help = (date: string) => sess(date, [["q", "help"]]);

describe("evidence days", () => {
  it("count only days with an unaided correct answer, as the Ritim trophy does", () => {
    const state = withSessions([ok("2026-12-01"), help("2026-12-02"), sess("2026-12-03", [["q", "wrong"]]), ok("2026-12-03")]);
    expect(evidenceDays(state)).toEqual(["2026-12-01", "2026-12-03"]);
  });
  it("ignore manual ticks, theory review marks and story progress", () => {
    const s = withSessions([]);
    const state: AppState = {
      ...s,
      topicProgress: { "detail-139": { theory: "2026-12-05" } },
      theoryReviewCompletions: [{ topicId: "detail-139", anchorDate: "2026-12-01", stage: 3, completedDate: "2026-12-05" }],
      explorations: { "academy:parantez-isyani": { completed: true } },
    };
    const r = streak(state, "2026-12-06", { twinOf: noTwin });
    expect(r).toMatchObject({ current: 0, best: 0, status: "new", protections: 0 });
  });
});

describe("streak across day boundaries", () => {
  it("counts consecutive evidence days and stays alive (pending) before today's first answer", () => {
    const state = withSessions([ok("2026-12-03"), ok("2026-12-04"), ok("2026-12-05")]);
    expect(streak(state, "2026-12-05", { twinOf: noTwin })).toMatchObject({ current: 3, status: "today", todayEvidence: true });
    expect(streak(state, "2026-12-06", { twinOf: noTwin })).toMatchObject({ current: 3, status: "pending", todayEvidence: false });
    // A whole missed day breaks it; best keeps the old run.
    expect(streak(state, "2026-12-07", { twinOf: noTwin })).toMatchObject({ current: 0, best: 3, status: "broken", daysSinceEvidence: 2 });
  });
  it("crosses month and year boundaries with the repo date helpers", () => {
    const days = ["2026-12-30", "2026-12-31", "2027-01-01", "2027-01-02"];
    const state = withSessions(days.map(ok));
    expect(streak(state, "2027-01-02", { twinOf: noTwin }).current).toBe(4);
    expect(streak(state, addDays("2027-01-02", 1), { twinOf: noTwin }).status).toBe("pending");
  });
  it("matches Ritim's best run when there are no rest days and no protections", () => {
    const state = withSessions(["2026-11-01", "2026-11-02", "2026-11-04", "2026-11-05", "2026-11-06", "2026-11-09"].map(ok));
    const ritim = evaluateTrophies(state, () => undefined).find((t) => t.id === "ritim")!.value;
    expect(streak(state, "2026-11-10", { twinOf: noTwin }).best).toBe(ritim);
    expect(ritim).toBe(3);
  });
  it("treats planned rest days as neutral: they neither count nor break", () => {
    // 2026-12-06 is a Sunday (weekday 0).
    const state = withSessions([ok("2026-12-05"), ok("2026-12-07")], { blockedWeekdays: [0] });
    expect(streak(state, "2026-12-07", { twinOf: noTwin })).toMatchObject({ current: 2, best: 2 });
    expect(streak(state, "2026-12-06", { twinOf: noTwin })).toMatchObject({ current: 1, status: "rest" });
  });
  it("is deterministic and never stores anything", () => {
    const state = withSessions([ok("2026-12-04"), ok("2026-12-05")]);
    const before = JSON.stringify(state);
    expect(streak(state, "2026-12-06", { twinOf: noTwin })).toEqual(streak(state, "2026-12-06", { twinOf: noTwin }));
    expect(JSON.stringify(state)).toBe(before);
  });
});

describe("seri koruması: earned only by permanent repairs", () => {
  // A mistake on day D is permanently repaired by an unaided retry, then a
  // later unaided answer at least three days after the mistake.
  const repairs = (questions: string[], mistakeDay: string) =>
    questions.flatMap((q) => [
      sess(mistakeDay, [[q, "wrong"]]),
      sess(addDays(mistakeDay, 1), [[q, "ok"]]),
      sess(addDays(mistakeDay, 3), [[q, "ok"]]),
    ]);
  it("three permanent repairs earn one protection; a quick retry alone earns none", () => {
    const quick = withSessions([sess("2026-11-01", [["a", "wrong"]]), sess("2026-11-02", [["a", "ok"]])]);
    expect(permanentRepairDays(quick, noTwin)).toEqual([]);
    const state = withSessions(repairs(["a", "b", "c"], "2026-11-01"));
    expect(permanentRepairDays(state, noTwin)).toEqual(["2026-11-04", "2026-11-04", "2026-11-04"]);
    expect(streak(state, "2026-11-04", { twinOf: noTwin })).toMatchObject({ protections: 1, repairs: 3, repairsToNext: REPAIRS_PER_PROTECTION });
  });
  it("covers exactly one missed day automatically, then the next gap breaks the streak", () => {
    const days = ["2026-11-10", "2026-11-11", "2026-11-12"];
    const repairDays = ["2026-11-10", "2026-11-10", "2026-11-10"];
    const state = withSessions(days.map(ok));
    // 13th missed: covered. 14th answered: run 4.
    const covered = withSessions([...days, "2026-11-14"].map(ok));
    expect(streak(covered, "2026-11-14", { repairDays })).toMatchObject({ current: 4, protections: 0, coveredDays: ["2026-11-13"] });
    // Two missed days with one protection: the second breaks it.
    expect(streak(state, "2026-11-15", { repairDays })).toMatchObject({ current: 0, best: 3, coveredDays: ["2026-11-13"] });
  });
  it("holds at most two protections and a protection earned today helps only from tomorrow", () => {
    const many = Array.from({ length: 9 }, () => "2026-11-01");
    const state = withSessions(["2026-11-01", "2026-11-02"].map(ok));
    expect(streak(state, "2026-11-02", { repairDays: many }).protections).toBe(MAX_PROTECTIONS);
    const late = withSessions(["2026-11-01", "2026-11-03"].map(ok));
    // Earned on the 2nd (the missed day itself): too late for the 2nd.
    expect(streak(late, "2026-11-03", { repairDays: ["2026-11-02", "2026-11-02", "2026-11-02"] })).toMatchObject({ current: 1, protections: 1 });
  });
  it("is not consumed while there is no streak to protect", () => {
    const state = withSessions([ok("2026-11-05")]);
    const r = streak(state, "2026-11-05", { repairDays: ["2026-11-01", "2026-11-01", "2026-11-01"] });
    expect(r).toMatchObject({ current: 1, protections: 1, coveredDays: [] });
  });
});

describe("XP level curve", () => {
  it("level L starts at 25·L·(L−1) and needs 50·L more", () => {
    expect([1, 2, 3, 4, 5, 6].map(levelStart)).toEqual([0, 50, 150, 300, 500, 750]);
    expect(levelOf(0)).toEqual({ level: 1, into: 0, span: LEVEL_STEP, nextAt: 50, progress: 0 });
    expect(levelOf(49).level).toBe(1);
    expect(levelOf(50)).toMatchObject({ level: 2, into: 0, span: 100, nextAt: 150 });
    expect(levelOf(185)).toMatchObject({ level: 3, into: 35, span: 150, progress: 35 / 150 });
    expect(levelOf(-5).level).toBe(1);
  });
});

describe("today's pack view", () => {
  it("a brand-new student gets an inviting first topic, not an empty pack", () => {
    const state = initialState();
    const plan = todayPlan(state, "2026-12-06");
    expect(plan.blocked).toBe(false);
    expect(plan.doneCount).toBe(0);
    expect(plan.next?.kind).toBe("topic");
    expect(plan.next?.topicId).toBe("detail-139");
    expect(plan.minutes).toBe(plan.pack.minutes);
    expect(plan.minutes).toBeLessThanOrEqual(state.settings.dailyMinutes);
    expect(aionSituation(state, plan, streak(state, "2026-12-06"), "2026-12-06")).toBe("first");
  });
  it("finished work stays in the pack from evidence and the ring counts it", () => {
    const lesson = lessonById("tyt-geo-temel-acilar-031")!;
    const ids = lesson.questions.map((q) => q.id);
    const learn: Session = {
      id: "learn1",
      lessonId: lesson.id,
      date: "2026-12-06",
      finishedAt: "2026-12-06T09:00:00.000Z",
      kind: "learn",
      minutes: 10,
      note: "",
      questionCount: ids.length,
      responses: ids.map((id) => {
        const q = lesson.questions.find((x) => x.id === id)!;
        return { questionId: id, selected: q.answer, correct: true, assisted: false, confidence: "medium" as const };
      }),
    };
    const state = finishSession(initialState(), learn);
    const plan = todayPlan(state, "2026-12-06");
    const done = plan.items.filter((i) => i.done);
    expect(done.map((i) => i.kind)).toEqual(["topic"]);
    expect(plan.doneCount).toBe(1);
    expect(xp(state)).toBe(25);
    expect(streak(state, "2026-12-06")).toMatchObject({ current: 1, status: "today" });
  });
  it("a closed day has no pack and Aion talks about rest", () => {
    const state = withSessions([], { blockedWeekdays: [0] });
    const plan = todayPlan(state, "2026-12-06");
    expect(plan).toMatchObject({ blocked: true, complete: false, items: [] });
    expect(aionSituation(state, plan, streak(state, "2026-12-06"), "2026-12-06")).toBe("rest");
    expect(tomorrowPack(state, "2026-12-06").blocked).toBe(false);
  });
  it("counts an open mistake repaired today without counting older repairs", () => {
    const state = withSessions([
      sess("2026-12-01", [["a", "wrong"], ["b", "wrong"]]),
      sess("2026-12-03", [["b", "ok"]]),
      sess("2026-12-06", [["a", "ok"], ["b", "ok"]]),
    ]);
    expect(mistakesRepairedOn(state, "2026-12-06")).toEqual(["a"]);
  });
});

describe("Aion lines", () => {
  it("pick one line per day and situation, deterministically, without guilt or score promises", () => {
    expect(aionLine("reviews", "2026-12-06")).toBe(aionLine("reviews", "2026-12-06"));
    const seen = new Set(Array.from({ length: 30 }, (_, i) => aionLine("default", addDays("2026-12-01", i))));
    expect(seen.size).toBeGreaterThan(1);
    for (const line of Object.values(AION_LINES).flat()) {
      expect(line).not.toMatch(/gerides|geri kald|puan|net garantisi|kaçırdın|tembel/i);
      expect(line).not.toMatch(/[✀-➿]/);
    }
  });
});
