import { describe, expect, it } from "vitest";
import { initialState, type Session } from "../src/domain/model";
import { validateState } from "../src/domain/storage";
import { beginExam, examCatalogue, examScore, finishExam } from "../src/domain/exams";
import type { ExamSession } from "../src/domain/examModel";
import {
  blankAnalysis,
  difficultyOutcome,
  errorSignals,
  netTrend,
  sectionNets,
  topicGroups,
  topicHeat,
  topLostTopics,
} from "../src/domain/examAutopsy";
import { examMissIndices, examMistakes, isExamQueued, queueExamRepair, queuedExamIds } from "../src/domain/examMistakes";
import { mistakeKey } from "../src/domain/mistakePatterns";
import { repairProgress } from "../src/domain/mistakeStatus";

function finished(specId: string, at: number, answer: (i: number, correct: number, options: number) => number | null, itemMs?: (i: number) => number) {
  const spec = examCatalogue().find((s) => s.id === specId)!;
  let state = beginExam(initialState(), spec, at, "learning");
  const draft = state.examDraft!;
  state = {
    ...state,
    examDraft: {
      ...draft,
      answers: draft.items.map((q, i) => answer(i, q.answer, q.options.length)),
      ...(itemMs ? { itemMs: draft.items.map((_, i) => itemMs(i)), viewedAt: undefined } : {}),
    },
  };
  return finishExam(state, draft.id, at + 600_000).examSessions[0];
}

const wrongOf = (correct: number, options: number) => (correct + 1) % options;

describe("deneme otopsisi", () => {
  const exam = finished("mixed-tyt", 1_000_000, (i, c, n) => (i % 4 === 0 ? null : i % 4 === 1 ? wrongOf(c, n) : c));

  it("splits nets by section and keeps net = correct − wrong / 4", () => {
    const sections = sectionNets(exam);
    expect(sections.map((s) => s.label)).toContain("Türkçe");
    const total = sections.reduce((n, s) => n + s.net, 0);
    expect(total).toBeCloseTo(examScore(exam).net, 10);
    for (const s of sections) expect(s.net).toBe(s.correct - s.wrong / 4);
    const branch = finished("branch-tyt-turkce", 5, (_, c) => c);
    expect(sectionNets(branch)).toHaveLength(1);
  });

  it("builds a per-topic heat table grouped by subject and sorted by lost net", () => {
    const rows = topicHeat(exam);
    expect(rows.reduce((n, r) => n + r.total, 0)).toBe(exam.items.length);
    for (const r of rows) {
      expect(r.lost).toBe(r.wrong * 1.25 + r.blank);
      expect(r.missedIds).toHaveLength(r.wrong + r.blank);
    }
    const groups = topicGroups(rows, "lost");
    for (let i = 1; i < groups.length; i++) expect(groups[i - 1].lost).toBeGreaterThanOrEqual(groups[i].lost);
    for (const g of groups)
      for (let i = 1; i < g.rows.length; i++) expect(g.rows[i - 1].lost).toBeGreaterThanOrEqual(g.rows[i].lost);
    const top = topLostTopics(exam);
    expect(top.length).toBeLessThanOrEqual(3);
    expect(top[0].lost).toBe(Math.max(...rows.map((r) => r.lost)));
  });

  it("crosses difficulty stars with the outcome", () => {
    const bands = difficultyOutcome(exam, (id) => (id.length % 3 === 0 ? 2 : id.length % 3 === 1 ? 5 : undefined));
    expect(bands.reduce((n, b) => n + b.total, 0)).toBe(exam.items.length);
    for (const b of bands) expect(b.correct + b.wrong + b.blank).toBe(b.total);
    expect(bands.map((b) => b.id)).not.toContain("zor");
  });

  it("finds blanks on topics studied or mastered before the exam", () => {
    const blankIndex = exam.answers.findIndex((a) => a === null);
    const lessonId = exam.items[blankIndex].lessonId;
    const session: Session = {
      id: "s1",
      lessonId,
      date: "1970-01-01",
      finishedAt: new Date(10).toISOString(),
      responses: Array.from({ length: 5 }, (_, i) => ({ questionId: `q${i}`, selected: 0, correct: true, assisted: false, confidence: "medium" as const })),
      kind: "learn",
      minutes: 3,
      note: "",
    };
    const result = blankAnalysis(exam, [session]);
    expect(result.blank).toBe(exam.answers.filter((a) => a === null).length);
    expect(result.attempted).toBeGreaterThan(0);
    expect(result.mastered).toBe(result.attempted);
    const after = { ...session, finishedAt: new Date(exam.finishedAt + 1).toISOString() };
    expect(blankAnalysis(exam, [after]).attempted).toBe(0);
  });

  it("summarises error types from tags and timing, and says answer changes are not recorded", () => {
    const timed = finished("branch-tyt-turkce", 2_000_000, (i, c, n) => (i < 4 ? wrongOf(c, n) : c), (i) => (i === 0 ? 1000 : i === 1 ? 10_000_000 : 60_000));
    const tagged = { [mistakeKey(timed.id, timed.items[2].id)]: { reason: "islem" } };
    const signals = errorSignals(timed, tagged);
    expect(signals.wrong).toBe(4);
    expect(signals.fastWrong).toBe(1);
    expect(signals.slowWrong).toBe(1);
    expect(signals.tags).toEqual([{ id: "islem", label: "İşlem hatası", count: 1 }]);
    expect(signals.untagged).toBe(3);
    expect(signals.changesRecorded).toBe(false);
    const old = { ...timed, itemMs: undefined } as ExamSession;
    expect(errorSignals(old, {}).fastWrong).toBeNull();
  });

  it("draws the net trend only from earlier exams of the same type", () => {
    const a = finished("branch-tyt-turkce", 1_000, (_, c) => c);
    const b = finished("branch-tyt-turkce", 2_000_000_000, (i, c, n) => (i < 3 ? wrongOf(c, n) : c));
    const other = finished("branch-tyt-din", 1_500_000, (_, c) => c);
    const later = finished("branch-tyt-turkce", 3_000_000_000, (_, c) => c);
    const trend = netTrend([later, b, other, a], b);
    expect(trend.map((p) => p.id)).toEqual([a.id, b.id]);
    expect(trend[1].current).toBe(true);
    expect(trend[1].net).toBe(examScore(b).net);
  });
});

describe("deneme yanlışları onarım kuyruğunda", () => {
  it("queues an exam once through explorations, keeps state valid and lists wrong and blank answers", () => {
    const exam = finished("branch-tyt-turkce", 1_000_000, (i, c, n) => (i === 0 ? null : i === 1 ? wrongOf(c, n) : c));
    const state = { ...initialState(), examSessions: [exam] };
    expect(examMissIndices(exam)).toEqual([0, 1]);
    const queued = queueExamRepair(state, exam.id);
    expect(queueExamRepair(queued, exam.id)).toBe(queued);
    expect(isExamQueued(queued.explorations, exam.id)).toBe(true);
    expect(validateState(queued)).toEqual(queued);
    expect(() => queueExamRepair(state, "missing")).toThrow();
    expect(examMistakes(queued.examSessions, queuedExamIds(state.explorations))).toEqual([]);
    const rows = examMistakes(queued.examSessions, queuedExamIds(queued.explorations));
    expect(rows.map((r) => r.selected)).toEqual([null, wrongOf(exam.items[1].answer, exam.items[1].options.length)]);
    expect(rows[0].origin.finishedAt).toBe(new Date(exam.finishedAt).toISOString());
  });

  it("skips questions already open from a session and keeps only the latest exam for a repeated miss", () => {
    const first = finished("branch-tyt-turkce", 1_000_000, (i, c, n) => (i < 2 ? wrongOf(c, n) : c));
    const ids = new Set([first.id]);
    expect(examMistakes([first], ids, new Set([first.items[0].id])).map((r) => r.item.id)).toEqual([first.items[1].id]);
    const second: ExamSession = { ...first, id: `${first.id}:2`, startedAt: first.startedAt + 10_000_000, deadline: first.deadline + 10_000_000, finishedAt: first.finishedAt + 10_000_000 };
    const rows = examMistakes([second, first], new Set([first.id, second.id]));
    expect(rows).toHaveLength(2);
    expect(rows.every((r) => r.exam.id === second.id)).toBe(true);
  });

  it("feeds the same three-stage repair: a later unaided correct answer passes the retry stage", () => {
    const exam = finished("branch-tyt-turkce", 1_000_000, (i, c, n) => (i === 0 ? wrongOf(c, n) : c));
    const [row] = examMistakes([exam], new Set([exam.id]));
    expect(repairProgress([], row.origin, row.item.id, [exam]).stage).toBe(1);
    const retry: Session = {
      id: "r",
      lessonId: row.item.lessonId,
      date: "2030-01-01",
      finishedAt: new Date(exam.finishedAt + 60_000).toISOString(),
      responses: [{ questionId: row.item.id, selected: row.item.answer, correct: true, assisted: false, confidence: "medium" }],
      kind: "learn",
      minutes: 1,
      note: "",
    };
    expect(repairProgress([retry], row.origin, row.item.id, [exam]).stage).toBeGreaterThan(1);
  });
});
