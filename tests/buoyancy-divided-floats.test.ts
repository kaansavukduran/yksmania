import { expect, it } from "vitest";
import { lessons } from "../src/domain/content";
import { dividedFloats, dividedFloatsFigures, dividedFloatsQuestion } from "../src/learning/buoyancyDividedFloatsQuestion";
import { practiceQuestionView } from "../src/learning/practiceQuestionView";
import { sourceQuestionPresentation } from "../src/learning/sourceExercises024";
import { savedSourceVisuals, sourceVisualRevisions } from "../src/learning/sourceVisualRevisions";

it("reads weight from submerged volume and density from its fraction", () => {
  expect(dividedFloats.map(({ wet }) => wet)).toEqual([3, 1, 3]);
  expect(dividedFloats.map(({ wet, total }) => wet / total)).toEqual([0.75, 0.5, 0.5]);
  expect(dividedFloatsQuestion.options[dividedFloatsQuestion.answer].tr).toBe("II ve III");
});

it("binds the source drawing through the normal lesson and guards all saved help roles", () => {
  const question = lessons.find(({ id }) => id === "sivilarin-kaldirma-kuvveti")!.questions.at(-1)!;
  expect(question).toBe(dividedFloatsQuestion);
  const view = practiceQuestionView({ id: question.id, prompt: question.prompt.tr, options: question.options.map(({ tr }) => tr), answer: question.answer, hint: question.hint.tr, explanation: question.explanation.tr, guidance: question.guidance });
  const presentation = sourceQuestionPresentation(view);
  expect(presentation?.figure).toBe(dividedFloatsFigures.figure);
  expect(presentation?.source.pageLabel).toContain("Fiziksel 58");
  expect(presentation?.stepFigures?.[0]).toMatchObject({ kind: "table", rows: [["P", "3", "4"], ["R", "1", "2"], ["S", "3", "6"]] });
  expect(sourceQuestionPresentation({ ...view, answer: 0 })).toBeUndefined();
  expect(sourceQuestionPresentation({ ...view, hint: "Önceki yardım" })?.hintFigure).toBeUndefined();
  expect(savedSourceVisuals(view, presentation, {}).stem).toBeUndefined();
  expect(savedSourceVisuals(view, presentation, sourceVisualRevisions(view, presentation)).steps).toHaveLength(3);
});
