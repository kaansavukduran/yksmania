import { describe, expect, it } from "vitest";
import { initialState, type AppState, type Response, type Session } from "../src/domain/model";
import { lessonById } from "../src/domain/content";
import { finishSession } from "../src/domain/scheduler";
import { setTopicCompletion, studyTopics } from "../src/domain/studyPlan";
import type { ExamSession } from "../src/domain/examModel";
import { examItemsByIds } from "../src/domain/exams";
import {
  isMixedExam,
  masteryMap,
  overallMastery,
  subjectMastery,
  topicMastery,
  weakestTopics,
} from "../src/domain/mastery";

const LESSON = "tyt-geo-temel-acilar-031";
const TOPIC = "topic-tyt-geo-temel-acilar-031";
const lesson = lessonById(LESSON)!;
const all = lesson.questions.map((q) => q.id);
type Mark = "ok" | "wrong" | "help" | "sure-wrong";
const respond = (ids: readonly string[], marks: readonly Mark[]): Response[] =>
  ids.map((id, i) => {
    const q = lesson.questions.find((x) => x.id === id)!;
    const m = marks[i] ?? "ok";
    const wrong = m === "wrong" || m === "sure-wrong";
    return {
      questionId: id,
      selected: wrong ? (q.answer + 1) % q.options.length : q.answer,
      correct: !wrong,
      assisted: m === "help",
      confidence: m === "sure-wrong" ? "high" : "medium",
    };
  });
const sess = (id: string, date: string, marks: Mark[], extra: Partial<Session> = {}, ids = all): Session => ({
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
const ok = (n: number, total = 10): Mark[] => Array.from({ length: total }, (_, i) => (i < n ? "ok" : "wrong"));
const exam = (id: string, date: string, ids: string[], answers: (number | null)[], kind: "mixed" | "branch" = "mixed"): ExamSession => {
  const items = examItemsByIds(ids);
  const startedAt = Date.parse(`${date}T10:00:00`);
  return {
    id,
    title: "t",
    kind,
    exam: "TYT",
    items,
    answers,
    flagged: [],
    index: 0,
    startedAt,
    deadline: startedAt + 600000,
    durationSeconds: 600,
    finishedAt: startedAt + 1000,
    timedOut: false,
    mode: "learning",
    helpLevels: items.map(() => 0),
  };
};
const m = (s: AppState, today = "2026-12-01") => topicMastery(s, TOPIC, today)!;

describe("F4 mastery chain", () => {
  it("no data: every topic is 'none', roll-ups are zero", () => {
    const map = masteryMap(initialState(), "2026-12-01");
    expect(map.size).toBe(studyTopics.length);
    expect([...map.values()].every((t) => t.stage === "none" && !t.fading)).toBe(true);
    const all = overallMastery(initialState(), "2026-12-01");
    expect(all.counts.none).toBe(studyTopics.length);
    expect(all.score).toBe(0);
    expect(weakestTopics(initialState(), "2026-12-01")).toEqual([]);
    expect(topicMastery(initialState(), "nope")).toBeUndefined();
  });
  it("a manual tick is EXPLAINED at most and marked manualOnly", () => {
    const s = setTopicCompletion(setTopicCompletion(initialState(), TOPIC, "theory", true, "2026-11-01"), TOPIC, "questions", true, "2026-11-02");
    const t = m(s);
    expect(t.stage).toBe("explained");
    expect(t.manualOnly).toBe(true);
    expect(t.evidenceBased).toBe(false);
    expect(t.firstStudied).toBeUndefined();
    expect(t.dates).toEqual({ explained: "2026-11-01" });
    expect(overallMastery(s, "2026-12-01").manualOnly).toBe(1);
    expect(overallMastery(s, "2026-12-01").score).toBe(0);
  });
  it("aided-only answers are EXPLAINED (evidence-based); ≥80% unaided on ≥5 is INDEPENDENT", () => {
    const aided = finishSession(initialState(), sess("s1", "2026-11-01", Array(10).fill("help")));
    expect(m(aided).stage).toBe("explained");
    expect(m(aided).manualOnly).toBe(false);
    const seven = finishSession(initialState(), sess("s1", "2026-11-01", ok(7)));
    expect(m(seven).stage).toBe("explained");
    const eight = finishSession(initialState(), sess("s1", "2026-11-01", ok(8)));
    expect(m(eight).stage).toBe("independent");
    expect(m(eight).dates.independent).toBe("2026-11-01");
    // 4 perfect answers in one sitting are not enough.
    const four = finishSession(initialState(), sess("s1", "2026-11-01", ok(4, 4), {}, all.slice(0, 4)));
    expect(m(four).stage).toBe("explained");
  });
  it("DELAYED needs ≥70% unaided on ≥3 answers at least 6 days after first study (day 7)", () => {
    const base = finishSession(initialState(), sess("s1", "2026-11-01", ok(9)));
    const day6 = finishSession(base, sess("s2", "2026-11-06", ok(10)));
    expect(m(day6).stage).toBe("independent");
    const day7 = finishSession(base, sess("s2", "2026-11-07", ok(7), { kind: "review", reviewId: base.reviews[1].id }));
    expect(m(day7).stage).toBe("delayed");
    expect(m(day7).dates.delayed).toBe("2026-11-07");
    const weak = finishSession(base, sess("s2", "2026-11-07", ok(6)));
    expect(m(weak).stage).toBe("independent");
    // Month boundary: 28 Nov → 4 Dec is 6 days.
    const b2 = finishSession(initialState(), sess("s1", "2026-11-28", ok(9)));
    expect(m(finishSession(b2, sess("s2", "2026-12-04", ok(9))), "2026-12-05").stage).toBe("delayed");
    expect(m(finishSession(b2, sess("s2", "2026-12-03", ok(9))), "2026-12-05").stage).toBe("independent");
  });
  it("TRANSFER needs mixed-context unaided success; a branch exam does not count", () => {
    let s = finishSession(initialState(), sess("s1", "2026-11-01", ok(9)));
    s = finishSession(s, sess("s2", "2026-11-08", ok(9)));
    const items = examItemsByIds(all.slice(0, 2));
    const right = items.map((i) => i.answer);
    const branch = { ...s, examSessions: [exam("exam:1:branch-x", "2026-11-10", all.slice(0, 2), right, "branch")] };
    expect(m(branch).stage).toBe("delayed");
    const smart = { ...s, examSessions: [exam("exam:1:smart-15-2026-11-10-8", "2026-11-10", all.slice(0, 2), right, "branch")] };
    expect(isMixedExam(smart.examSessions[0])).toBe(true);
    expect(m(smart).stage).toBe("transfer");
    expect(m(smart).dates.transfer).toBe("2026-11-10");
    const helped = { ...smart, examSessions: [{ ...smart.examSessions[0], helpLevels: [1, 1] as never }] };
    expect(m(helped).stage).toBe("delayed");
    // Transfer evidence without the delayed link does not jump the chain.
    const early = finishSession(initialState(), sess("s1", "2026-11-01", ok(9)));
    expect(m({ ...early, examSessions: smart.examSessions }).stage).toBe("independent");
    expect(m({ ...early, examSessions: smart.examSessions }).dates.transfer).toBeUndefined();
  });
  it("fading: an open review past due; sealed reviews stop fading", () => {
    const s = finishSession(initialState(), sess("s1", "2026-11-01", ok(9)));
    expect(m(s, "2026-11-03").fading).toBe(false);
    expect(m(s, "2026-11-03").nextReviewDate).toBe("2026-11-03");
    expect(m(s, "2026-11-04").fading).toBe(true);
    const sealed = finishSession(s, sess("r1", "2026-11-04", ok(10), { kind: "review", reviewId: s.reviews[0].id }));
    const t = m(sealed, "2026-11-04");
    expect(t.overdueReviews).toBe(1); // the day-3 theory recall is still open
    const failed = finishSession(s, sess("r1", "2026-11-04", ok(2), { kind: "review", reviewId: s.reviews[0].id }));
    expect(m(failed, "2026-11-05").overdueReviews).toBe(1); // theory recall only: the repair (due 5th) is not overdue on the 5th
    expect(m(failed, "2026-11-06").overdueReviews).toBe(2);
  });
});

describe("F4 roll-ups and weakest topics", () => {
  it("subject roll-up counts stages per subject", () => {
    const s = finishSession(initialState(), sess("s1", "2026-11-01", ok(9)));
    const geo = subjectMastery(s, "2026-11-02").find((x) => x.subjectId === "tyt-geometri")!;
    expect(geo.counts.independent).toBe(1);
    expect(geo.total).toBeGreaterThan(1);
    expect(geo.score).toBeGreaterThan(0);
  });
  it("confident wrong answers rank first; a later unaided correct clears them", () => {
    const other = lessonById("rasyonel-sayilar")!;
    let s = finishSession(initialState(), {
      ...sess("a", "2026-11-01", []),
      lessonId: other.id,
      questionCount: other.questions.length,
      responses: other.questions.map((q) => ({ questionId: q.id, selected: (q.answer + 1) % q.options.length, correct: false, assisted: false, confidence: "low" as const })),
    });
    s = finishSession(s, sess("b", "2026-11-01", ["sure-wrong", ...ok(9, 9)]));
    const weak = weakestTopics(s, "2026-11-02");
    expect(weak[0].topicId).toBe(TOPIC);
    expect(weak[0].reasons).toContain("confident-wrong");
    expect(weak[1].topicId).toBe("detail-202");
    const fixed = finishSession(s, sess("c", "2026-11-02", ["ok"], {}, [all[0]]));
    expect(weakestTopics(fixed, "2026-11-02")[0].topicId).toBe("detail-202");
    expect(weakestTopics(fixed, "2026-11-02", 1)).toHaveLength(1);
  });
});
