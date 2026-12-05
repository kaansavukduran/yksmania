import { expect, it } from "vitest";
import { lessonById } from "../src/domain/content";
import { resolvedGuidance } from "../src/learning/questionHelp";
import { sourceQuestionPresentation } from "../src/learning/sourceExercises024";
import { requiredSourceVisuals } from "../src/learning/sourceVisualRequirements";
import { missingRequiredSourceVisuals } from "../src/learning/sourceVisualRevisions";

it.each([
  [1, "f020-geo-dunya-sekli-hareket-2", "Kuzeyde, 76,5°", /76,5|gözlemcinin kuzeyinde/, 4],
  [2, "f020-geo-dunya-sekli-hareket-3", "Güneş ufuk altındadır; görünür öğle gölgesi hesaplanmaz.", /ufuk altında|gündüz süresi sıfır/, 3],
] as const)("keeps the original answer and binds visual roles only to %s", (index, id, answer, hidden, steps) => {
  const card = lessonById("dunya-sekli-hareket")!.questions[index];
  expect(card.id).toBe(id);
  expect(card.options[card.answer].tr).toBe(answer);
  const question = {
    id, prompt: card.prompt.tr, options: card.options.map(option => option.tr),
    answer: card.answer, hint: card.hint.tr, explanation: card.explanation.tr,
  };
  const snapshot = { ...question, guidance: resolvedGuidance(question) };
  const visuals = sourceQuestionPresentation(snapshot);
  expect(missingRequiredSourceVisuals(requiredSourceVisuals.get(id), visuals)).toEqual([]);
  expect(visuals?.figure?.kind).toBe("geometry");
  expect(visuals?.stepFigures).toHaveLength(steps);
  expect(visuals?.figure?.alt).not.toMatch(hidden);
  expect(visuals?.hintFigure?.alt).not.toMatch(hidden);
  expect(sourceQuestionPresentation({ ...snapshot, options: [...snapshot.options].reverse() })).toBeUndefined();
  expect(sourceQuestionPresentation({ ...snapshot, hint: "Eski ipucu." })).toMatchObject({
    figure: { kind: "geometry" }, hintFigure: undefined, stepFigures: undefined,
  });
});
