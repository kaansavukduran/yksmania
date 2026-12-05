import { expect, it } from "vitest";
import { lessonById } from "../src/domain/content";
import { barFieldDirectionQuestion, compassDirectionQuestion } from "../src/learning/magnetDirectionQuestionFigures";
import { resolvedGuidance } from "../src/learning/questionHelp";
import { sourceQuestionPresentation } from "../src/learning/sourceExercises024";
import { requiredSourceVisuals } from "../src/learning/sourceVisualRequirements";
import { missingRequiredSourceVisuals, savedSourceVisuals, sourceVisualRevisions } from "../src/learning/sourceVisualRevisions";

it.each([
  [3, barFieldDirectionQuestion, "N→S ve S→N", /içeride S’den N’ye|dışarıda N’den S’ye/],
  [4, compassDirectionQuestion, "Sağa", /N ucu sağa|S ucu sola/],
] as const)("keeps the original concept answer and opens the direction only with matching help", (index, id, correctText, hidden) => {
  const card = lessonById("miknatislar-ve-manyetik-alan")!.questions[index];
  expect(card.id).toBe(id);
  expect(card.options[card.answer].tr).toBe(correctText);
  const original = {
    id, prompt: card.prompt.tr, options: card.options.map(option => option.tr),
    answer: card.answer, hint: card.hint.tr, explanation: card.explanation.tr,
  };
  const q = { ...original, guidance: resolvedGuidance(original) };
  const figures = sourceQuestionPresentation(q);
  expect(missingRequiredSourceVisuals(requiredSourceVisuals.get(id), figures)).toEqual([]);
  expect(figures?.figure?.alt).not.toMatch(hidden);
  expect(figures?.hintFigure?.alt).not.toMatch(hidden);
  const revision = sourceVisualRevisions(q, figures);
  expect(savedSourceVisuals(q, figures, {}).stem).toBeUndefined();
  expect(savedSourceVisuals(q, figures, { ...revision, solutionFigureRevision: "0".repeat(14) }).steps).toBeUndefined();
  expect(savedSourceVisuals(q, figures, revision).steps?.[1].alt).toMatch(hidden);
});
