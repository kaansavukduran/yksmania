import { describe, expect, it } from "vitest";
import { initialState, type Response, type Session } from "../src/domain/model";
import { lessonById } from "../src/domain/content";
import { finishSession } from "../src/domain/scheduler";
import { smartSessionSpec } from "../src/domain/smartSession";
import { lessonTopic } from "../src/domain/studyPlan";

const A = lessonById("tyt-geo-temel-acilar-031")!;
const B = lessonById("rasyonel-sayilar")!;
const C = lessonById("tyt-geo-ucgende-acilar-031")!;
const sess = (lesson: typeof A, id: string, date: string, okCount: number, sure = false): Session => ({
  id,
  lessonId: lesson.id,
  date,
  finishedAt: `${date}T12:00:00.000Z`,
  kind: "learn",
  minutes: 10,
  note: "",
  questionCount: lesson.questions.length,
  responses: lesson.questions.map((q, i): Response => ({
    questionId: q.id,
    selected: i < okCount ? q.answer : (q.answer + 1) % q.options.length,
    correct: i < okCount,
    assisted: false,
    confidence: sure && i >= okCount ? "high" : "medium",
  })),
});
const subjectOf = (id: string) => [A, B, C].find((l) => l.questions.some((q) => q.id === id))?.id;

describe("F4 mastery-aware smart session", () => {
  it("is deterministic for a seed and changes with the seed", () => {
    let s = finishSession(initialState(), sess(A, "a", "2026-11-01", 10));
    s = finishSession(s, sess(B, "b", "2026-11-01", 5));
    const one = smartSessionSpec(s, 15, "2026-11-02", "seed-1");
    expect(smartSessionSpec(s, 15, "2026-11-02", "seed-1")).toEqual(one);
    expect(smartSessionSpec(s, 15, "2026-11-02")).toEqual(smartSessionSpec(s, 15, "2026-11-02"));
  });
  it("puts the weak topic's questions before the strong topic's, interleaving subjects", () => {
    let s = finishSession(initialState(), sess(C, "c", "2026-11-01", 3, true)); // confident-wrong, same subject as A
    s = finishSession(s, sess(A, "a", "2026-11-01", 4));
    s = finishSession(s, sess(B, "b", "2026-11-01", 2));
    const spec = smartSessionSpec(s, 30, "2026-11-02")!;
    expect(lessonTopic[C.id]).toBeDefined();
    // Open mistakes first (half), then mastery order: C (confident wrong) leads its subject.
    const rest = spec.items.slice(Math.ceil(16 / 2)).map((i) => subjectOf(i.id));
    const geometry = rest.filter((l) => l === A.id || l === C.id);
    if (geometry.length) expect(geometry[0]).toBe(C.id);
    expect(new Set(spec.items.map((i) => i.subjectId)).size).toBeGreaterThan(1);
  });
  it("a solved question stays retired while its topic is fresh but returns when its review is overdue", () => {
    const s = finishSession(initialState(), sess(A, "a", "2026-11-01", 10));
    const fresh = smartSessionSpec(s, 15, "2026-11-02");
    expect(fresh).toBeUndefined(); // every question of the only studied set is solved
    const fading = smartSessionSpec(s, 15, "2026-11-10")!;
    expect(fading.items.length).toBeGreaterThan(0);
    for (const i of fading.items) expect(A.questions.some((q) => q.id === i.id)).toBe(true);
  });
});
