import { expect, it } from "vitest";
import { lessonById } from "../src/domain/content";
import { resolvedGuidance } from "../src/learning/questionHelp";
import { sourceQuestionPresentation } from "../src/learning/sourceExercises024";
import { requiredSourceVisuals } from "../src/learning/sourceVisualRequirements";
import { missingRequiredSourceVisuals } from "../src/learning/sourceVisualRevisions";

it("keeps the accepted biology question and binds diagrams to the right stem and help snapshot", () => {
  const card = lessonById("hucre-zarinda-madde-alisverisleri")!.questions[5];
  expect(card.id).toBe("f093-membrane-6");
  expect(card.options[card.answer].tr).toBe("Protoplast su kaybeder; zar çeperden uzaklaşır");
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
  expect(visual?.figure?.alt).not.toMatch(/su kaybı|uzaklaş/i);
  expect(visual?.hintFigure?.alt).not.toMatch(/su kaybı|uzaklaş/i);
  expect(sourceQuestionPresentation({ ...snapshot, answer: 0 })).toBeUndefined();
  expect(sourceQuestionPresentation({ ...snapshot, explanation: "Eski açıklama." })?.figure).toBeDefined();
  expect(sourceQuestionPresentation({ ...snapshot, explanation: "Eski açıklama." })?.stepFigures).toBeUndefined();
});
