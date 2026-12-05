import { expect, it } from "vitest";
import { lessonById } from "../src/domain/content";
import { facingPolesQuestion, unknownMagnetismQuestion } from "../src/learning/magnetObservationsFigures";
import { resolvedGuidance } from "../src/learning/questionHelp";
import { sourceQuestionPresentation } from "../src/learning/sourceExercises024";
import { requiredSourceVisuals } from "../src/learning/sourceVisualRequirements";
import { missingRequiredSourceVisuals, savedSourceVisuals, sourceVisualRevisions } from "../src/learning/sourceVisualRevisions";

it.each([
  [0, facingPolesQuestion, "İtme", "geometry", /kuvvet etki ediyor|itme/],
  [2, unknownMagnetismQuestion, "Cismin kalıcı mıknatıs olması", "group", /mıknatıslanma|zorunlu değil/],
] as const)("binds the original answer and hidden help to the existing magnetism card %s", (index, id, key, kind, forbidden) => {
  const card = lessonById("miknatislar-ve-manyetik-alan")!.questions[index];
  expect(card.id).toBe(id);
  expect(card.options[card.answer].tr).toBe(key);
  const q = {
    id, prompt: card.prompt.tr, options: card.options.map(option => option.tr),
    answer: card.answer, hint: card.hint.tr, explanation: card.explanation.tr,
  };
  const version = { ...q, guidance: resolvedGuidance(q) };
  const source = sourceQuestionPresentation(version);
  expect(missingRequiredSourceVisuals(requiredSourceVisuals.get(id), source)).toEqual([]);
  expect(source?.figure?.kind).toBe(kind);
  expect(source?.figure?.alt).not.toMatch(forbidden);
  expect(source?.hintFigure?.alt).not.toMatch(forbidden);
  const revisions = sourceVisualRevisions(version, source);
  expect(savedSourceVisuals(version, source, {}).stem).toBeUndefined();
  expect(savedSourceVisuals(version, source, revisions).steps).toHaveLength(3);
  expect(sourceQuestionPresentation({ ...version, prompt: "Önceki soru sürümü." })).toBeUndefined();
  expect(sourceQuestionPresentation({ ...version, hint: "Önceki ipucu." })?.stepFigures).toBeUndefined();
});
