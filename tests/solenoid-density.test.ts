import { expect, it } from "vitest";
import { lessonById } from "../src/domain/content";
import { longSolenoidField, solenoidDensityQuestion } from "../src/learning/solenoidDensity";
import { resolvedGuidance } from "../src/learning/questionHelp";
import { sourceQuestionPresentation } from "../src/learning/sourceExercises024";
import { requiredSourceVisuals } from "../src/learning/sourceVisualRequirements";
import { missingRequiredSourceVisuals } from "../src/learning/sourceVisualRevisions";

it("uses the same ideal field for equal turns per length and zero for zero current", () => {
  const first = longSolenoidField(250, .2, 2);
  expect(first).toBeCloseTo(.001 * Math.PI, 10);
  expect(longSolenoidField(500, .4, 2)).toBeCloseTo(first, 10);
  expect(longSolenoidField(500, .2, 2)).toBeCloseTo(2 * first, 10);
  expect(longSolenoidField(500, .4, 0)).toBe(0);
});

it("keeps the existing ninth question answer and places the equality after three help steps", () => {
  const card = lessonById("miknatislar-ve-manyetik-alan")!.questions[8];
  expect(card.id).toBe(solenoidDensityQuestion);
  expect(card.options[card.answer].tr).toBe("Aynı kalır");
  const raw = {
    id: card.id, prompt: card.prompt.tr, options: card.options.map(option => option.tr),
    answer: card.answer, hint: card.hint.tr, explanation: card.explanation.tr,
  };
  const q = { ...raw, guidance: resolvedGuidance(raw) };
  const figures = sourceQuestionPresentation(q);
  expect(missingRequiredSourceVisuals(requiredSourceVisuals.get(card.id), figures)).toEqual([]);
  expect(figures?.figure?.kind).toBe("group");
  expect(figures?.figure?.alt).not.toMatch(/B büyüklüğü aynı/);
  expect(figures?.stepFigures?.[2].alt).toContain("B büyüklüğü aynı");
  expect(sourceQuestionPresentation({ ...q, answer: (q.answer + 1) % q.options.length })).toBeUndefined();
  expect(sourceQuestionPresentation({ ...q, explanation: "Önceki çözüm." })?.stepFigures).toBeUndefined();
});
