import { expect, it } from "vitest";
import { forge015GeographyLessons } from "../src/learning/forge015Geography";
import { northSlopeFigures, northSlopeQuestionId, summerRainFigures, summerRainQuestionId } from "../src/learning/climateQuestionFigures";
import { resolvedGuidance } from "../src/learning/questionHelp";
import { sourceQuestionPresentation } from "../src/learning/sourceExercises024";

it("keeps figures and help tied to each original question revision", () => {
  const lesson = forge015GeographyLessons.find(({ id }) => id === "turkiye-iklimi")!;
  for (const [id, expected] of [[summerRainQuestionId, summerRainFigures], [northSlopeQuestionId, northSlopeFigures]] as const) {
    const q = lesson.questions.find(({ id: questionId }) => questionId === id)!;
    const original = {
      id: q.id, prompt: q.prompt.tr, options: q.options.map(({ tr }) => tr),
      hint: q.hint.tr, explanation: q.explanation.tr, answer: q.answer,
    };
    const bound = { ...original, guidance: resolvedGuidance(original) };
    const shown = sourceQuestionPresentation(bound);
    expect(shown?.figure).toEqual(expected.figure);
    expect(shown?.hintFigure).toEqual(expected.hintFigure);
    expect(shown?.stepFigures).toEqual(expected.stepFigures);
    expect(shown?.source.shortLabel).toBe("Özgün öğretim soruları");

    expect(sourceQuestionPresentation({ ...bound, answer: (bound.answer + 1) % 5 })).toBeUndefined();
    expect(sourceQuestionPresentation({ ...bound, explanation: "Başka çözüm." })?.figure).toEqual(expected.figure);
    expect(sourceQuestionPresentation({ ...bound, explanation: "Başka çözüm." })?.stepFigures).toBeUndefined();
  }
});

it("keeps the original rainfall total and the windward inference out of their initial diagrams", () => {
  expect(summerRainFigures.figure.labels?.map(({ text }) => text)).toEqual([
    "Yağış (mm)", "0", "Haz.", "20", "Tem.", "10", "Ağu.", "15",
  ]);
  expect(JSON.stringify([summerRainFigures.figure, summerRainFigures.hintFigure])).not.toContain("45");
  expect(summerRainFigures.stepFigures[1].alt).toContain("45 milimetre");
  expect(northSlopeFigures.figure.segments?.length).toBe(northSlopeFigures.hintFigure.segments?.length);
  expect(northSlopeFigures.hintFigure.alt).not.toContain("yükselir");
  expect(northSlopeFigures.stepFigures[1].alt).toContain("kuzey yamacında");
});
