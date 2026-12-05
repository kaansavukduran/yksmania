import { expect, it } from "vitest";
import { lessonById } from "../src/domain/content";
import { straightWireDirectionQuestion, straightWireRatioQuestion, straightWireStrengthQuestion } from "../src/learning/straightWireQuestionFigures";
import { resolvedGuidance } from "../src/learning/questionHelp";
import { sourceQuestionPresentation } from "../src/learning/sourceExercises024";
import { requiredSourceVisuals } from "../src/learning/sourceVisualRequirements";
import { missingRequiredSourceVisuals } from "../src/learning/sourceVisualRevisions";

it.each([
  [5, straightWireDirectionQuestion, "Yukarı", /yukarı/i],
  [6, straightWireStrengthQuestion, "40", /kırk mikrotesla/i],
  [7, straightWireRatioQuestion, "4", /alan dört/i],
] as const)("keeps the original straight-wire question and stages the given drawing separately", (index, id, answer, later) => {
  const card = lessonById("miknatislar-ve-manyetik-alan")!.questions[index];
  expect(card.id).toBe(id);
  expect(card.options[card.answer].tr).toBe(answer);
  const raw = {
    id, prompt: card.prompt.tr, options: card.options.map(option => option.tr),
    answer: card.answer, hint: card.hint.tr, explanation: card.explanation.tr,
  };
  const q = { ...raw, guidance: resolvedGuidance(raw) };
  const figures = sourceQuestionPresentation(q);
  expect(missingRequiredSourceVisuals(requiredSourceVisuals.get(id), figures)).toEqual([]);
  expect(figures?.figure?.alt).not.toMatch(later);
  expect(figures?.hintFigure?.alt).not.toMatch(later);
  expect(figures?.stepFigures?.[2].alt).toMatch(later);
  expect(sourceQuestionPresentation({ ...q, options: q.options.slice().reverse() })).toBeUndefined();
  expect(sourceQuestionPresentation({ ...q, hint: "Önceki soru yardımı" })?.stepFigures).toBeUndefined();
});
