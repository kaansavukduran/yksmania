import { expect, it } from "vitest";
import { forge022PhysicsLessons } from "../src/learning/forge022Physics";
import { resolvedGuidance } from "../src/learning/questionHelp";
import { sourceQuestionPresentation } from "../src/learning/sourceExercises024";
import { springSpeedQuestionId } from "../src/learning/springSpeedQuestionFigures";

it("binds the signed position geometry and calculation steps to the existing AYT physics question", () => {
  const card = forge022PhysicsLessons.find(({ id }) => id === "basit-harmonik-hareket")!
    .questions.find(({ id }) => id === springSpeedQuestionId)!;
  const raw = {
    id: card.id, prompt: card.prompt.tr, options: card.options.map(({ tr }) => tr),
    answer: card.answer, hint: card.hint.tr, explanation: card.explanation.tr, guidance: card.guidance,
  };
  const q = { ...raw, guidance: resolvedGuidance(raw) };
  const visual = sourceQuestionPresentation(q);
  expect(visual?.figure).toMatchObject({
    kind: "geometry", circles: [{ center: [220, 148], radius: 8, emphasis: true }],
    labels: [{ text: "−10" }, { text: "0" }, { text: "+10" }, { text: "+6 cm" }, { text: "x (cm)" }],
  });
  expect(visual?.hintFigure?.alt).not.toContain("32");
  expect(visual?.stepFigures?.[1]).toMatchObject({ rows: expect.arrayContaining([["ω × √(A² − x²)", "32 cm/s"]]) });
  expect(sourceQuestionPresentation({ ...q, options: [...q.options].reverse() })).toBeUndefined();
  expect(sourceQuestionPresentation({ ...q, hint: "Başka ipucu" })).toMatchObject({
    figure: { kind: "geometry" }, hintFigure: undefined, stepFigures: undefined,
  });
});
