import { describe, expect, it } from "vitest";
import { lessons } from "../src/domain/content";
import { questionContentIssues } from "../src/domain/questionContent";
import { questionGuidanceSchema } from "../src/domain/questionHelpModel";
import { helpPanels } from "../src/learning/questionHelp";
import { sourceQuestionPresentation } from "../src/learning/sourceExercises024";
import { forge1113AytMath } from "../src/learning/forge1113AytMath";
import { forge1113AytGeometry } from "../src/learning/forge1113AytGeometry";
import { forge1113TurkishParagraph } from "../src/learning/forge1113TurkishParagraph";
import { forge1113QuestionsByLesson } from "../src/learning/forge1113QuestionBank";
import type { Question } from "../src/domain/model";

/*
 * Forge 1113 (F5) soru dalgası: AYT Matematik 60, AYT Geometri 40 ve TYT Türkçe
 * paragraf 30 özgün soru. Her soru mevcut dersin sonuna eklenir; cevap harfleri
 * dengelidir ve doğru seçenek, en uzun seçenek olma ipucunu taşımaz.
 */
const parts = {
  math: forge1113AytMath,
  geometry: forge1113AytGeometry,
  turkish: forge1113TurkishParagraph,
};
const all = (part: { byLesson: Record<string, Question[]> }) => Object.values(part.byLesson).flat();
const bank = Object.values(parts).flatMap(all);
const len = (s: string) => [...s].length;
const strictlyLongest = (q: Question) =>
  q.options.every((o, i) => i === q.answer || len(o.tr) < len(q.options[q.answer].tr));

describe("Forge 1113 soru bankası", () => {
  it("ders başına sayılar ve toplam", () => {
    expect(all(parts.math)).toHaveLength(60);
    expect(all(parts.geometry)).toHaveLength(40);
    expect(all(parts.turkish)).toHaveLength(30);
    expect(new Set(bank.map((q) => q.id)).size).toBe(130);
  });

  it("her soru beş seçenekli, tek cevaplı ve tam rehberli", () => {
    for (const q of bank) {
      expect(q.options).toHaveLength(5);
      expect(new Set(q.options.map((o) => o.tr)).size).toBe(5);
      expect(q.answer).toBeGreaterThanOrEqual(0);
      expect(q.answer).toBeLessThan(5);
      const g = questionGuidanceSchema.parse(q.guidance);
      expect(g.optionReasons).toHaveLength(5);
      expect(g.optionReasons[q.answer].startsWith("Doğru:")).toBe(true);
      expect(g.optionReasons.filter((r) => r.startsWith("Doğru:"))).toHaveLength(1);
      expect(g.steps.length).toBeGreaterThanOrEqual(2);
      expect(g.steps.length).toBeLessThanOrEqual(5);
      expect(q.hint.tr.trim()).not.toBe("");
      const view = { id: q.id, prompt: q.prompt.tr, passage: q.passage?.tr, options: q.options.map((o) => o.tr), answer: q.answer, explanation: q.explanation.tr, hint: q.hint.tr, guidance: q.guidance };
      expect(helpPanels(view).length).toBeGreaterThanOrEqual(3);
      expect(questionContentIssues(q)).toEqual([]);
    }
  });

  it("Türkçe paragraf metinleri 90–160 sözcük ve her metne üç soru", () => {
    const passages = new Map<string, number>();
    for (const q of all(parts.turkish)) {
      const text = q.passage!.tr;
      const words = text.split(/\s+/).filter(Boolean).length;
      expect(words).toBeGreaterThanOrEqual(90);
      expect(words).toBeLessThanOrEqual(160);
      passages.set(text, (passages.get(text) ?? 0) + 1);
    }
    expect(passages.size).toBe(10);
    expect([...passages.values()].every((n) => n === 3)).toBe(true);
  });

  it("cevap harfleri her bölümde eşit dağılır", () => {
    for (const part of Object.values(parts)) {
      const qs = all(part);
      const counts = [0, 1, 2, 3, 4].map((i) => qs.filter((q) => q.answer === i).length);
      expect(counts.every((c) => c === qs.length / 5)).toBe(true);
    }
  });

  it("doğru seçenek en fazla %20 oranında en uzun seçenektir", () => {
    const longest = bank.filter(strictlyLongest).length;
    expect(longest / bank.length).toBeLessThanOrEqual(0.2);
  });

  it("yeni sorular mevcut derslerin sonuna eklenir", () => {
    for (const [lessonId, added] of Object.entries(forge1113QuestionsByLesson)) {
      const lesson = lessons.find((l) => l.id === lessonId);
      expect(lesson, lessonId).toBeDefined();
      expect(lesson!.questions.slice(-added.length).map((q) => q.id)).toEqual(added.map((q) => q.id));
    }
  });

  it("geometri sorularının en az üçte biri çizimle açılır", () => {
    const geometry = all(parts.geometry);
    const figured = geometry.filter((q) =>
      sourceQuestionPresentation({ id: q.id, prompt: q.prompt.tr, options: q.options.map((o) => o.tr), answer: q.answer, hint: q.hint.tr, explanation: q.explanation.tr, guidance: q.guidance })?.figure,
    );
    expect(figured.length).toBe(parts.geometry.figures.length);
    expect(figured.length * 3).toBeGreaterThanOrEqual(geometry.length);
  });
});
