import { describe, expect, it } from "vitest";
import { initialState, type AppState, type Session } from "../src/domain/model";
import { validateState } from "../src/domain/storage";
import { beginExam, changeExam, examCatalogue, finishExam, isStrictExam, subjectRows } from "../src/domain/exams";
import { beginStrictExam, questionLastSeen, rankCandidates, strictCue, strictPlan } from "../src/domain/examStrict";
import type { ExamItem } from "../src/domain/examModel";

const spec = (id: string) => examCatalogue().find((s) => s.id === id)!;
const countBy = (items: readonly ExamItem[]) =>
  items.reduce<Record<string, number>>((m, i) => ((m[i.subjectId] = (m[i.subjectId] ?? 0) + 1), m), {});

function sessionWith(ids: string[], finishedAt: string, lessonId = "x"): Session {
  return {
    id: `s-${finishedAt}`,
    lessonId,
    date: finishedAt.slice(0, 10),
    finishedAt,
    responses: ids.map((questionId) => ({ questionId, selected: 0, correct: true, assisted: false, confidence: "medium" as const })),
    kind: "learn",
    minutes: 5,
    note: "",
  };
}

describe("sınav modu soru seçimi", () => {
  it("keeps the official TYT and AYT distribution and is deterministic for a seed", () => {
    const tyt = spec("mixed-tyt");
    const a = strictPlan(tyt, new Map(), "seed-1")!;
    const b = strictPlan(tyt, new Map(), "seed-1")!;
    const c = strictPlan(tyt, new Map(), "seed-2")!;
    expect(a.items.map((i) => i.id)).toEqual(b.items.map((i) => i.id));
    expect(a.items.map((i) => i.id)).not.toEqual(c.items.map((i) => i.id));
    const wanted: Record<string, number> = {
      "tyt-turkce": 40, "tyt-matematik": 30, "tyt-geometri": 10, "tyt-tarih": 5, "tyt-cografya": 5,
      "tyt-felsefe": 5, "tyt-din": 5, "tyt-fizik": 7, "tyt-kimya": 7, "tyt-biyoloji": 6,
    };
    const counts = countBy(a.items);
    for (const section of a.sections) expect(section.count).toBe(Math.min(section.wanted, section.count));
    for (const [subject, n] of Object.entries(wanted))
      if (!a.shortSections.length) expect(counts[subject]).toBe(n);
    expect(a.wanted).toBe(120);
    expect(a.blocks.map((b) => b.label)).toEqual(["Türkçe", "Temel Matematik", "Sosyal Bilimler", "Fen Bilimleri"]);
    const ayt = strictPlan(spec("mixed-ayt"), new Map(), "s")!;
    expect(ayt.sections.map((s) => s.wanted)).toEqual([30, 10, 14, 13, 13]);
    expect(ayt.wanted).toBe(80);
    if (!a.shortSections.length) expect(a.durationSeconds).toBe(165 * 60);
    expect(new Set(a.items.map((i) => i.id)).size).toBe(a.items.length);
  });

  it("puts never-seen questions first, then the least recently seen", () => {
    const random = () => 0.42;
    const item = (id: string) => ({ id }) as ExamItem;
    const rows = [[item("a1"), item("a2"), item("a3")], [item("b1"), item("b2")]];
    const seen = new Map([["a1", 300], ["b1", 100], ["a2", 200]]);
    const ranked = rankCandidates(rows, seen, random).map((i) => i.id);
    expect(ranked.slice(0, 2).sort()).toEqual(["a3", "b2"]);
    expect(ranked.slice(2)).toEqual(["b1", "a2", "a1"]);
  });

  it("avoids every question already seen in sessions or exams while the bank allows and reports honestly", () => {
    const branch = spec("branch-tyt-turkce");
    const fresh = strictPlan(branch, new Map(), "z")!;
    expect(fresh.seen).toBe(0);
    const seenIds = fresh.items.slice(0, 10).map((i) => i.id);
    const state: AppState = { ...initialState(), sessions: [sessionWith(seenIds, "2026-11-01T10:00:00.000Z")] };
    const lastSeen = questionLastSeen(state);
    const plan = strictPlan(branch, lastSeen, "z")!;
    const bankUnseen = plan.sections[0].unseenBank;
    expect(plan.fresh).toBe(Math.min(plan.items.length, bankUnseen));
    if (bankUnseen >= plan.items.length) for (const id of seenIds) expect(plan.items.map((i) => i.id)).not.toContain(id);
    else expect(plan.reusedSections).toEqual([plan.sections[0].label]);
  });

  it("reuses the oldest seen questions when unseen ones run out", () => {
    const branch = spec("branch-tyt-din");
    const n = strictPlan(branch, new Map(), "q")!.items.length;
    const bank = subjectRows(["tyt-din"]).flat();
    // Bankadaki her soru görülmüş olsun (ilk ikisi hariç): en eskiler önce gelmeli.
    const lastSeen = new Map(bank.slice(2).map((item, i) => [item.id, 1_000_000 - i] as const));
    const rows = strictPlan(branch, lastSeen, "q")!;
    expect(rows.sections[0].unseenBank).toBe(2);
    expect(rows.fresh).toBe(2);
    expect(rows.items.slice(0, 2).map((i) => i.id).sort()).toEqual(bank.slice(0, 2).map((i) => i.id).sort());
    expect(rows.reusedSections).toHaveLength(1);
    const seenPart = rows.items.filter((i) => lastSeen.has(i.id)).map((i) => lastSeen.get(i.id)!);
    expect([...seenPart].sort((a, b) => a - b)).toEqual(seenPart);
    expect(rows.items.length).toBe(n);
  });

  it("refuses non-catalogue papers", () => {
    const custom = { ...spec("branch-tyt-turkce"), id: "custom", title: "x" };
    expect(strictPlan(custom, new Map(), "a")).toBeUndefined();
  });
});

describe("sınav modu kuralları", () => {
  it("marks the draft as strict, refuses help and locks answers at time-up while learning mode stays open", () => {
    const branch = spec("branch-tyt-turkce");
    let state = beginStrictExam(initialState(), branch, 1000, "seed");
    const draft = state.examDraft!;
    expect(isStrictExam(draft)).toBe(true);
    expect(draft.mode).toBe("simulation");
    expect(draft.helpEnabled).toBe(false);
    expect(validateState(state)).toEqual(state);
    expect(() => changeExam(state, draft.id, { type: "help", index: 0, level: 1 }, 2000)).toThrow("EXAM_HELP_DISABLED");
    expect(() => changeExam(state, draft.id, { type: "help-enabled", index: 0, value: true }, 2000)).toThrow("EXAM_HELP_DISABLED");
    state = changeExam(state, draft.id, { type: "answer", index: 0, value: 1 }, 2000);
    state = changeExam(state, draft.id, { type: "answer", index: 0, value: 2 }, 2500);
    state = changeExam(state, draft.id, { type: "answer", index: 1, value: null }, 2600);
    expect(state.examDraft!.answers[0]).toBe(2);
    expect(() => changeExam(state, draft.id, { type: "answer", index: 2, value: 0 }, draft.deadline)).toThrow("EXAM_TIME_UP");
    // App closed past the deadline: the paper is handed in at the deadline.
    const ended = finishExam(state, draft.id, draft.deadline + 3_600_000);
    expect(ended.examSessions[0].finishedAt).toBe(draft.deadline);
    expect(ended.examSessions[0].timedOut).toBe(true);
    expect(validateState(JSON.parse(JSON.stringify(ended)))).toEqual(ended);
    const early = finishExam(state, draft.id, 5000).examSessions[0];
    expect(early.timedOut).toBe(false);

    const learning = beginExam(initialState(), branch, 1000, "learning");
    expect(isStrictExam(learning.examDraft!)).toBe(false);
    const legacy = beginExam(initialState(), branch, 1000);
    expect(isStrictExam(legacy.examDraft!)).toBe(false);
    const late = changeExam(legacy, legacy.examDraft!.id, { type: "answer", index: 0, value: 0 }, legacy.examDraft!.deadline + 1);
    expect(late.examDraft!.answers[0]).toBe(0);
  });

  it("announces the last 15 and 5 minutes only when the exam is long enough", () => {
    expect(strictCue(20 * 60_000, 165 * 60_000)).toBeNull();
    expect(strictCue(14 * 60_000, 165 * 60_000)).toBe(15);
    expect(strictCue(4 * 60_000, 165 * 60_000)).toBe(5);
    expect(strictCue(0, 165 * 60_000)).toBeNull();
    expect(strictCue(4 * 60_000, 10 * 60_000)).toBe(5);
    expect(strictCue(9 * 60_000, 10 * 60_000)).toBeNull();
  });
});
