import { expect, test } from "vitest";
import { forge012PhysicsLessons } from "../src/learning/forge012Physics";
import { resolvedGuidance } from "../src/learning/questionHelp";
import { sourceQuestionPresentation } from "../src/learning/sourceExercises024";

const shadow = forge012PhysicsLessons.find(lesson => lesson.id === "golge-yari-golge")!;

test.each([
  [1, "172", "24 cm"], [4, "173", "6 cm"], [7, "173", "0 cm"], [8, "174", "Yarı gölge"],
])("binds shadow item %i and its help only to the verified revisions", (index, page, result) => {
  const q = shadow.questions[index - 1];
  const candidate = {
    id: q.id, prompt: q.prompt.tr, options: q.options.map(option => option.tr),
    answer: q.answer, hint: q.hint.tr, explanation: q.explanation.tr,
  };
  const current = { ...candidate, guidance: resolvedGuidance(candidate) };
  const card = sourceQuestionPresentation(current);
  expect(card?.source.publicUrl).toMatch(new RegExp(`#page=${page}$`));
  const resultLabel = new RegExp(`(?<![0-9,])${result}`, "iu");
  expect(card?.figure?.alt).not.toMatch(resultLabel);
  expect(card?.hintFigure?.alt).not.toMatch(resultLabel);
  expect(card?.stepFigures).toHaveLength(3);
  expect(card?.stepFigures?.[2].alt).toMatch(resultLabel);
  expect(sourceQuestionPresentation({ ...current, answer: (current.answer + 1) % 5 })).toBeUndefined();
  expect(sourceQuestionPresentation({ ...current, passage: "Eski deneme metni" })).toBeUndefined();
  const oldSolution = sourceQuestionPresentation({ ...current, explanation: "Eski çözüm" });
  expect(oldSolution?.figure).toEqual(card?.figure);
  expect(oldSolution?.hintFigure).toBeUndefined();
  expect(oldSolution?.stepFigures).toBeUndefined();
});
