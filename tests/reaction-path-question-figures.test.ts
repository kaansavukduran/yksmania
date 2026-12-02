import { expect, it } from "vitest";
import { forge019ChemistryLessons } from "../src/learning/forge019Chemistry";
import { resolvedGuidance } from "../src/learning/questionHelp";
import { reactionPathQuestionId } from "../src/learning/reactionPathQuestionFigures";
import { sourceQuestionPresentation } from "../src/learning/sourceExercises024";

it("binds the energy profile and help only to the original question revision", () => {
  const raw = forge019ChemistryLessons.find(({ id }) => id === "ayt-tepkime-hizi")!
    .questions.find(({ id }) => id === reactionPathQuestionId)!;
  const question = {
    id: raw.id, prompt: raw.prompt.tr, options: raw.options.map(({ tr }) => tr),
    answer: raw.answer, hint: raw.hint.tr, explanation: raw.explanation.tr, guidance: raw.guidance,
  };
  const bound = { ...question, guidance: resolvedGuidance(question) };
  const visual = sourceQuestionPresentation(bound);
  expect(visual?.figure).toMatchObject({
    labels: [{ text: "E (kJ/mol)" }, { text: "50" }, { text: "20" }, { text: "−10" }, { text: "Tepkime yolu" }],
  });
  expect(visual?.hintFigure?.alt).not.toContain("30");
  expect(visual?.stepFigures?.map((step) => step.kind === "table" ? step.rows[0][1] : null))
    .toEqual(["50 − 20 = 30 kJ/mol", "50 − (−10) = 60 kJ/mol", "−10 − 20 = −30 kJ/mol"]);
  expect(sourceQuestionPresentation({ ...bound, hint: "Eski yardım" })).toMatchObject({
    figure: { kind: "geometry" }, hintFigure: undefined, stepFigures: undefined,
  });
  expect(sourceQuestionPresentation({ ...bound, answer: (bound.answer + 1) % bound.options.length })).toBeUndefined();
});
