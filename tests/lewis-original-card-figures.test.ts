import { expect, it } from "vitest";
import { localizedQuestionView } from "../src/domain/questionPresentation";
import { chemicalSpeciesLesson } from "../src/learning/chemicalSpecies";
import { carbonDioxideCardFigures, nitrogenMonoxideCardFigures } from "../src/learning/lewisOriginalCardFigures";
import { resolvedGuidance } from "../src/learning/questionHelp";
import { sourceQuestionPresentation } from "../src/learning/sourceExercises024";

it("binds the given drawings and solved structures to their original question and help revisions", () => {
  for (const [id, figures, strokes, dots] of [
    ["chemical-species-5", carbonDioxideCardFigures, 2, 12],
    ["chemical-species-8", nitrogenMonoxideCardFigures, 2, 7],
  ] as const) {
    const { prompt, options, answer, hint, explanation } = localizedQuestionView(chemicalSpeciesLesson.questions.find((question) => question.id === id)!);
    const base = { id, prompt: prompt.tr, options: options.map(({ tr }) => tr), answer, hint: hint.tr, explanation: explanation.tr };
    const question = { ...base, guidance: resolvedGuidance(base) };
    expect(question.guidance?.steps).toHaveLength(3);
    const presentation = sourceQuestionPresentation(question);
    expect(presentation?.figure).toEqual(figures.figure);
    expect(presentation?.stepFigures).toEqual(figures.stepFigures);
    expect(figures.figure.segments).toHaveLength(strokes);
    expect(figures.figure.points).toHaveLength(dots);
    expect(sourceQuestionPresentation({ ...question, prompt: "Farklı eski soru metni" })).toBeUndefined();
    expect(sourceQuestionPresentation({ ...question, hint: "Eski ipucu" })?.stepFigures).toBeUndefined();
  }
  const final = carbonDioxideCardFigures.stepFigures[1];
  expect(final).toMatchObject({ segments: expect.any(Array), points: expect.any(Array) });
  if (final.kind !== "geometry") throw new Error("Expected a carbon dioxide structure");
  expect(final.segments).toHaveLength(4);
  expect(final.points).toHaveLength(8);
});
