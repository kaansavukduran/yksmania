import { expect, it } from "vitest";
import { lessons } from "../src/domain/content";
import { overflowComparisonFigures, overflowComparisonForces, overflowComparisonGiven, overflowComparisonQuestion } from "../src/learning/buoyancyOverflowWeightQuestion";
import { practiceQuestionView } from "../src/learning/practiceQuestionView";
import { sourceQuestionPresentation } from "../src/learning/sourceExercises024";

it("distinguishes equal displacement from unequal weight and bottom support", () => {
  const forces = overflowComparisonGiven.map(({ displacedMillilitres, increase }) => overflowComparisonForces(displacedMillilitres, increase));
  expect(forces).toEqual([
    { buoyancy: 2.5, weight: 8.5, support: 6 },
    { buoyancy: 2.5, weight: 2.5, support: 0 },
  ]);
  for (const { buoyancy, weight, support } of forces) expect(buoyancy + support).toBe(weight);
});

it("binds the essential source measurements with the correct help revision", () => {
  const question = lessons.find(({ id }) => id === "sivilarin-kaldirma-kuvveti")!.questions[12];
  expect(question).toBe(overflowComparisonQuestion);
  const view = practiceQuestionView({ id: question.id, prompt: question.prompt.tr, options: question.options.map(({ tr }) => tr), answer: question.answer, hint: question.hint.tr, explanation: question.explanation.tr, guidance: question.guidance });
  const presentation = sourceQuestionPresentation(view);
  expect(presentation?.figure).toBe(overflowComparisonFigures.figure);
  expect(presentation?.figure).toMatchObject({ kind: "table", rows: [["K", "250 mL", "6 N"], ["L", "250 mL", "0 N"]] });
  expect(presentation?.stepFigures).toHaveLength(3);
  expect(sourceQuestionPresentation({ ...view, answer: 1 })).toBeUndefined();
  expect(sourceQuestionPresentation({ ...view, hint: "Eski ipucu" })?.stepFigures).toBeUndefined();
});
