import { expect, it } from "vitest";
import { carrierQuestionId } from "../src/learning/carrierQuestionFigures";
import { forge093BiologyLessons } from "../src/learning/forge093Biology";
import { resolvedGuidance } from "../src/learning/questionHelp";
import { sourceQuestionPresentation } from "../src/learning/sourceExercises024";

it("binds glucose dimensions and help diagrams only to the matching question revisions", () => {
  const bound = forge093BiologyLessons.flatMap(({ questions }) => questions).find(({ id }) => id === carrierQuestionId)!;
  const question = {
    id: bound.id, prompt: bound.prompt.tr, options: bound.options.map(({ tr }) => tr),
    answer: bound.answer, hint: bound.hint.tr, explanation: bound.explanation.tr,
  };
  const guidance = resolvedGuidance(question);
  const visuals = sourceQuestionPresentation({ ...question, guidance });
  expect(visuals?.figure?.kind).toBe("geometry");
  if (visuals?.figure?.kind === "geometry") {
    expect(visuals.figure.circles).toHaveLength(8);
    expect(visuals.figure.labels?.map(({ text }) => text)).toEqual(["Dış · 6", "İç · 2", "Taşıyıcı"]);
  }
  expect(visuals?.hintFigure?.alt).not.toContain("Kolaylaştırılmış difüzyon");
  expect(visuals?.stepFigures?.map(({ kind }) => kind)).toEqual(["geometry", "table", "table"]);
  expect(sourceQuestionPresentation({ ...question, guidance, options: [...question.options].reverse() })).toBeUndefined();
  expect(sourceQuestionPresentation({ ...question, guidance, hint: "Önceki ipucu" })).toMatchObject({
    figure: { kind: "geometry" }, hintFigure: undefined, stepFigures: undefined,
  });
});
