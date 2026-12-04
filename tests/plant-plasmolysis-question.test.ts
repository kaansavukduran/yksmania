import { expect, it } from "vitest";
import { lessonById } from "../src/domain/content";
import { resolvedGuidance } from "../src/learning/questionHelp";
import { sourceQuestionPresentation } from "../src/learning/sourceExercises024";
import { requiredSourceVisuals } from "../src/learning/sourceVisualRequirements";
import { missingRequiredSourceVisuals } from "../src/learning/sourceVisualRevisions";

it.each([
  { index: 5, id: "f093-membrane-6", correct: "Protoplast su kaybeder; zar çeperden uzaklaşır", hidden: /su kaybı|uzaklaş/i },
  { index: 7, id: "f093-membrane-8", correct: "Fagositoz ve ekzositoz", hidden: /fagositoz|ekzositoz/i },
])("keeps $id and binds diagrams to its accepted stem and help snapshot", ({ index, id, correct, hidden }) => {
  const card = lessonById("hucre-zarinda-madde-alisverisleri")!.questions[index];
  expect(card.id).toBe(id);
  expect(card.options[card.answer].tr).toBe(correct);
  const base = {
    id: card.id,
    prompt: card.prompt.tr,
    options: card.options.map(option => option.tr),
    answer: card.answer,
    hint: card.hint?.tr,
    explanation: card.explanation.tr,
  };
  const snapshot = { ...base, guidance: resolvedGuidance(base) };
  const visual = sourceQuestionPresentation(snapshot);
  expect(visual?.source.title).toBe("OGM Dört Dörtlük TYT Biyoloji");
  expect(missingRequiredSourceVisuals(requiredSourceVisuals.get(card.id), visual)).toEqual([]);
  expect(visual?.figure?.alt).not.toMatch(hidden);
  expect(visual?.hintFigure?.alt).not.toMatch(hidden);
  expect(sourceQuestionPresentation({ ...snapshot, answer: 4 })).toBeUndefined();
  expect(sourceQuestionPresentation({ ...snapshot, explanation: "Eski açıklama." })?.figure).toBeDefined();
  expect(sourceQuestionPresentation({ ...snapshot, explanation: "Eski açıklama." })?.stepFigures).toBeUndefined();
});
