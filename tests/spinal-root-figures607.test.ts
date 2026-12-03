import { expect, it } from "vitest";
import { lessonById } from "../src/domain/content";
import { localizedQuestionView } from "../src/domain/questionPresentation";
import { practiceQuestionView } from "../src/learning/practiceQuestionView";
import { resolvedGuidance } from "../src/learning/questionHelp";
import { sourceQuestionPresentation } from "../src/learning/sourceExercises024";
import { spinalRootQuestionFigures, spinalRootQuestionId } from "../src/learning/spinalRootQuestionFigures";

it("binds the three spinal root visual roles to the exact existing question and help", () => {
  const q = localizedQuestionView(lessonById("sinir-sistemi-omurilik")!.questions.find(q => q.id === spinalRootQuestionId)!);
  const question = practiceQuestionView({
    id: q.id, prompt: q.prompt.tr, passage: q.passage?.tr,
    options: q.options.map(({ tr }) => tr), answer: q.answer,
    hint: q.hint.tr, explanation: q.explanation.tr, guidance: q.guidance,
  });
  const bound = { ...question, guidance: resolvedGuidance(question) };
  expect(bound.answer).toBe(2);

  const result = sourceQuestionPresentation(bound);
  expect(result).toMatchObject({
    ...spinalRootQuestionFigures, source: {
      shortLabel: "Özgün öğretim soruları",
      pageLabel: "Fiziksel 20. sayfa, basılı 18",
    },
  });
  expect(sourceQuestionPresentation({ ...bound, answer: 3 })).toBeUndefined();
  expect(sourceQuestionPresentation({ ...bound, prompt: "Arka kök de kesilmiştir." })).toBeUndefined();
  const oldHelp = sourceQuestionPresentation({ ...bound, explanation: "Önceki çözüm." });
  expect(oldHelp?.figure).toEqual(spinalRootQuestionFigures.figure);
  expect(oldHelp?.hintFigure).toBeUndefined();
  expect(oldHelp?.stepFigures).toBeUndefined();
});
