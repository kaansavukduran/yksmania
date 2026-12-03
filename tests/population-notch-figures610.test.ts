import { expect, it } from "vitest";
import { lessonById } from "../src/domain/content";
import { localizedQuestionView } from "../src/domain/questionPresentation";
import { practiceQuestionView } from "../src/learning/practiceQuestionView";
import { resolvedGuidance } from "../src/learning/questionHelp";
import { sourceQuestionPresentation } from "../src/learning/sourceExercises024";
import { populationNotchFigures, populationNotchQuestionId } from "../src/learning/populationNotchFigures";

it("binds the population pyramid visual roles to the exact existing question and help", () => {
  const q = localizedQuestionView(lessonById("nufus-piramitleri")!.questions.find(q => q.id === populationNotchQuestionId)!);
  const question = practiceQuestionView({
    id: q.id, prompt: q.prompt.tr, passage: q.passage?.tr,
    options: q.options.map(({ tr }) => tr), answer: q.answer,
    hint: q.hint.tr, explanation: q.explanation.tr, guidance: q.guidance,
  });
  const bound = { ...question, guidance: resolvedGuidance(question) };
  expect(bound.answer).toBe(3);

  const result = sourceQuestionPresentation(bound);
  expect(result).toMatchObject({
    ...populationNotchFigures, source: {
      shortLabel: "Özgün öğretim soruları",
      pageLabel: "Fiziksel 17. sayfa, basılı 15, 8. soru",
    },
  });
  expect(sourceQuestionPresentation({ ...bound, answer: 4 })).toBeUndefined();
  expect(sourceQuestionPresentation({ ...bound, prompt: "Ortadaki çubuk daha uzundur." })).toBeUndefined();
  const oldHelp = sourceQuestionPresentation({ ...bound, explanation: "Önceki çözüm." });
  expect(oldHelp?.figure).toEqual(populationNotchFigures.figure);
  expect(oldHelp?.hintFigure).toBeUndefined();
  expect(oldHelp?.stepFigures).toBeUndefined();
});
