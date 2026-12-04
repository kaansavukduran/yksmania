import { expect, it } from "vitest";
import { lessonById } from "../src/domain/content";
import { greenWaveTimingQuestion } from "../src/learning/greenWaveTimingQuestion";
import { sourceQuestionPresentation } from "../src/learning/sourceExercises024";
import { requiredSourceVisuals } from "../src/learning/sourceVisualRequirements";
import { missingRequiredSourceVisuals, savedSourceVisuals, sourceVisualRevisions } from "../src/learning/sourceVisualRevisions";

const card = greenWaveTimingQuestion;
const snapshot = {
  id: card.id,
  prompt: card.prompt.tr,
  options: card.options.map(option => option.tr),
  answer: card.answer,
  hint: card.hint.tr,
  explanation: card.explanation.tr,
  guidance: card.guidance,
};

it("publishes an independently solvable original green wave question with its reviewed visual roles", () => {
  const lesson = lessonById("dogrusal-hareket");
  expect(lesson?.questions.at(-1)).toBe(card);
  expect(snapshot.options[snapshot.answer]).toBe(`${800 / (72 / 3.6) - 18} s`);
  const visual = sourceQuestionPresentation(snapshot);
  expect(visual?.source.itemLabel).toContain("özgün");
  expect(visual?.figure?.alt).toContain("72 km/sa");
  expect(missingRequiredSourceVisuals(requiredSourceVisuals.get(card.id), visual)).toEqual([]);
  const revisions = sourceVisualRevisions(snapshot, visual);
  expect(revisions.visibleFigureRevision).toMatch(/^[a-f0-9]{14}$/);
  expect(revisions.solutionFigureRevision).toMatch(/^[a-f0-9]{14}$/);
  expect(savedSourceVisuals(snapshot, visual, revisions).steps).toHaveLength(3);
});

it("does not apply current answer visuals to a different saved prompt or help revision", () => {
  expect(sourceQuestionPresentation({ ...snapshot, prompt: "Yedek soru metni" })).toBeUndefined();
  const olderHelp = { ...snapshot, explanation: "Yedek açıklaması" };
  const updatedVisual = sourceQuestionPresentation(olderHelp);
  expect(updatedVisual?.figure?.title).toBe("Yeşil dalga sürat levhası");
  expect(updatedVisual?.hintFigure).toBeUndefined();
  expect(updatedVisual?.stepFigures).toBeUndefined();
});
