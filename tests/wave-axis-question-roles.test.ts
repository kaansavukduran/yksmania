import { expect, it } from "vitest";
import { lessonById } from "../src/domain/content";
import { localizedQuestionView } from "../src/domain/questionPresentation";
import { resolvedGuidance } from "../src/learning/questionHelp";
import { sourceQuestionPresentation } from "../src/learning/sourceExercises024";

it.each([
  ["dalgalara-giris-q3", "Konum x (m)", "0,3", "1,1", "λ = 0,8 m", /0,8 m/],
  ["dalgalara-giris-q10", "Zaman t (s)", "0,7", "1,2", "f = 1 / (0,5 s) = 2 Hz", /0,5 s|2 Hz/],
])("keeps question %s's figure bound to the original problem and help revision", (id, axis, first, second, result, hidden) => {
  const original = lessonById("dalgalara-giris")!.questions.find((question) => question.id === id)!;
  const current = localizedQuestionView(original);
  const input = {
    id,
    prompt: current.prompt.tr,
    passage: current.passage?.tr,
    options: current.options.map(({ tr }) => tr),
    answer: current.answer,
    hint: current.hint.tr,
    explanation: current.explanation.tr,
    guidance: current.guidance,
  };
  const question = { ...input, guidance: resolvedGuidance(input) };
  const presentation = sourceQuestionPresentation(question);
  if (presentation?.figure?.kind !== "geometry") throw new Error("Expected an exact question figure");
  expect(presentation.figure.labels?.map(({ text }) => text)).toEqual(["Uzanım y", axis, first, second]);
  const crests = presentation.figure.points ?? [];
  expect(crests).toHaveLength(2);
  expect(crests[0].at[1]).toEqual(crests[1].at[1]);
  expect(crests[0].at[0]).toBeLessThan(crests[1].at[0]);
  expect(JSON.stringify([presentation.figure, presentation.hintFigure])).not.toMatch(hidden);
  expect(presentation.stepFigures).toHaveLength(3);
  expect(presentation.stepFigures?.[2]).toMatchObject({ kind: "math", expression: { kind: "text", text: result } });
  expect(sourceQuestionPresentation({ ...question, options: [...question.options].reverse() })).toBeUndefined();
  expect(sourceQuestionPresentation({ ...question, prompt: original.prompt.tr })).toBeUndefined();
  const oldHelp = sourceQuestionPresentation({ ...question, explanation: "Eski açıklama" });
  expect(oldHelp?.figure).toBe(presentation.figure);
  expect(oldHelp?.hintFigure).toBeUndefined();
  expect(oldHelp?.stepFigures).toBeUndefined();
});
