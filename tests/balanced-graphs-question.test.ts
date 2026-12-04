import { expect, it } from "vitest";
import { lessonById } from "../src/domain/content";
import { balancedGraphsQuestion } from "../src/learning/balancedGraphsQuestion";
import { sourceQuestionPresentation } from "../src/learning/sourceExercises024";
import { requiredSourceVisuals } from "../src/learning/sourceVisualRequirements";
import { missingRequiredSourceVisuals } from "../src/learning/sourceVisualRevisions";

const card = balancedGraphsQuestion;
const snapshot = {
  id: card.id,
  prompt: card.prompt.tr,
  options: card.options.map(option => option.tr),
  answer: card.answer,
  hint: card.hint.tr,
  explanation: card.explanation.tr,
  guidance: card.guidance,
};

it("keeps the original graph question after existing Newton questions with its required visual roles", () => {
  const previous = lessonById("newton")?.questions.at(6)?.id;
  expect(previous).toBe("newton-sabit-kuvvet-hiz-zaman-gorselli");
  expect(lessonById("newton")?.questions.at(7)).toBe(card);
  expect(snapshot.options[snapshot.answer]).toBe("X: Q ve S. Y: A, B ve C.");
  const visual = sourceQuestionPresentation(snapshot);
  expect(visual?.source.itemLabel).toContain("özgün");
  expect(missingRequiredSourceVisuals(requiredSourceVisuals.get(card.id), visual)).toEqual([]);
});

it("blocks both current charts for a changed saved stem and blocks help for an older explanation", () => {
  expect(sourceQuestionPresentation({ ...snapshot, prompt: "Eski soru." })).toBeUndefined();
  const older = sourceQuestionPresentation({ ...snapshot, explanation: "Eski açıklama." });
  expect(older?.figure?.kind).toBe("geometry");
  expect(older?.hintFigure).toBeUndefined();
  expect(older?.stepFigures).toBeUndefined();
});
