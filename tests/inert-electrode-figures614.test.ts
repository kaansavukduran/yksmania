import { expect, it } from "vitest";
import { lessonById } from "../src/domain/content";
import { localizedQuestionView } from "../src/domain/questionPresentation";
import { practiceQuestionView } from "../src/learning/practiceQuestionView";
import { resolvedGuidance } from "../src/learning/questionHelp";
import { sourceQuestionPresentation } from "../src/learning/sourceExercises024";
import { inertElectrodeQuestionFigures, inertElectrodeQuestionId } from "../src/learning/inertElectrodeQuestionFigures";

it("binds the galvanic cell visual roles to the exact existing question and help", () => {
  const q = localizedQuestionView(lessonById("elektrokimyasal-piller")!.questions.find(q => q.id === inertElectrodeQuestionId)!);
  const question = practiceQuestionView({
    id: q.id, prompt: q.prompt.tr, passage: q.passage?.tr,
    options: q.options.map(({ tr }) => tr), answer: q.answer,
    hint: q.hint.tr, explanation: q.explanation.tr, guidance: q.guidance,
  });
  const bound = { ...question, guidance: resolvedGuidance(question) };
  expect(bound.answer).toBe(1);

  expect(bound.guidance?.steps).toHaveLength(inertElectrodeQuestionFigures.stepFigures.length);
  expect(inertElectrodeQuestionFigures.figure.alt).toContain("2 H⁺ + 2 e⁻ → H₂");
  expect(inertElectrodeQuestionFigures.figure.alt).not.toContain("birikim");
  const result = sourceQuestionPresentation(bound);
  expect(result).toMatchObject({
    ...inertElectrodeQuestionFigures, source: {
      shortLabel: "Özgün öğretim soruları",
      pageLabel: "Fiziksel 200. sayfa · 12.1.2.1(c)",
    },
  });
  expect(sourceQuestionPresentation({ ...bound, answer: 0 })).toBeUndefined();
  expect(sourceQuestionPresentation({ ...bound, prompt: "Katotta Cu katısı oluşur." })).toBeUndefined();
  const oldHelp = sourceQuestionPresentation({ ...bound, explanation: "Önceki çözüm." });
  expect(oldHelp?.figure).toEqual(inertElectrodeQuestionFigures.figure);
  expect(oldHelp?.hintFigure).toBeUndefined();
  expect(oldHelp?.stepFigures).toBeUndefined();
});
