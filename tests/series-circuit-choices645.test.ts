import { expect, it } from "vitest";
import { lessonById } from "../src/domain/content";
import { forge020PhysicsLessons } from "../src/learning/forge020Physics";
import { sourceQuestionPresentation } from "../src/learning/sourceExercises024";
import { seriesCircuitBookletUrl, seriesCircuitChoiceFigures, seriesCircuitChoiceQuestion } from "../src/learning/seriesCircuitChoices";

it("adds the original exercise after preserved AC questions and keeps all five schematic options", () => {
  const previous = forge020PhysicsLessons.find((lesson) => lesson.id === "alternatif-akim")!;
  const lesson = lessonById("alternatif-akim")!;
  expect(lesson.questions.slice(0, previous.questions.length)).toEqual(previous.questions);
  expect(lesson.questions.at(-1)).toEqual(seriesCircuitChoiceQuestion);
  expect(seriesCircuitChoiceQuestion.options[seriesCircuitChoiceQuestion.answer].tr).toBe("Sığaç");
  expect(new Set(seriesCircuitChoiceFigures.optionFigures.map((figure) => JSON.stringify(figure.segments))).size).toBe(5);
  expect(seriesCircuitChoiceFigures.stepFigures).toHaveLength(3);
});

it("pins the stem, options and solution figures to the corresponding revisions", () => {
  const question = seriesCircuitChoiceQuestion;
  const help = {
    id: question.id,
    prompt: question.prompt.tr,
    options: question.options.map(({ tr }) => tr),
    answer: question.answer,
    hint: question.hint.tr,
    explanation: question.explanation.tr,
    guidance: question.guidance,
  };
  const own = sourceQuestionPresentation(help)!;
  expect(own.source).toMatchObject({ publicUrl: seriesCircuitBookletUrl, shortLabel: "Özgün öğretim soruları" });
  expect(own.optionFigureRevision).toMatch(/^[a-f0-9]{14}$/);
  expect(own.optionFigures).toEqual(seriesCircuitChoiceFigures.optionFigures);
  expect(own.stepFigures).toEqual(seriesCircuitChoiceFigures.stepFigures);
  expect(sourceQuestionPresentation({ ...help, options: [...help.options].reverse() })).toBeUndefined();
  const newHint = sourceQuestionPresentation({ ...help, hint: "Başka bir ipucu" })!;
  expect(newHint.figure).toBe(own.figure);
  expect(newHint.hintFigure).toBeUndefined();
  expect(newHint.stepFigures).toBeUndefined();
});
