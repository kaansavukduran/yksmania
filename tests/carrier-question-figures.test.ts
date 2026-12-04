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
  expect(visuals?.figure?.kind).toBe("group");
  if (visuals?.figure?.kind === "group") {
    const [data, diagram] = visuals.figure.figures;
    expect(data).toMatchObject({
      kind: "table", rows: [["Dış derişim", "6"], ["İç derişim", "2"], ["Geçiş yolu", "Glikoza uygun taşıyıcı"], ["Doğrudan ATP", "Yok"]],
    });
    expect(diagram.kind).toBe("geometry");
    if (diagram.kind === "geometry") {
      expect(diagram.circles).toHaveLength(8);
      expect(diagram.labels?.map(({ text }) => text)).toEqual(["Dış · 6", "İç · 2", "Taşıyıcı"]);
    }
  }
  expect(visuals?.hintFigure?.alt).not.toContain("Kolaylaştırılmış difüzyon");
  expect(visuals?.stepFigures?.map(({ kind }) => kind)).toEqual(["geometry", "geometry", "table"]);
  expect(visuals?.stepFigures?.[0].alt).toContain("dıştaki 6 birimden içteki 2 birime");
  expect(visuals?.stepFigures?.[2]).toMatchObject({
    rows: expect.arrayContaining([["Bu veride sınanmadı", "Başka bir gradyana eşlenme"]]),
  });
  expect(sourceQuestionPresentation({ ...question, guidance, options: [...question.options].reverse() })).toBeUndefined();
  expect(sourceQuestionPresentation({ ...question, guidance, hint: "Önceki ipucu" })).toMatchObject({
    figure: { kind: "group" }, hintFigure: undefined, stepFigures: undefined,
  });
});
