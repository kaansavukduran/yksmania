import { expect, it } from "vitest";
import { lessonById } from "../src/domain/content";
import { practiceQuestionView } from "../src/learning/practiceQuestionView";
import { sarcomereQuestionFigures, sarcomereQuestionSnapshot } from "../src/learning/sarcomerePassageEvidence";
import { sourceQuestionPresentation } from "../src/learning/sourceExercises024";
import { requiredSourceVisuals } from "../src/learning/sourceVisualRequirements";
import { missingRequiredSourceVisuals } from "../src/learning/sourceVisualRevisions";

it("keeps the existing card and binds its diagrams to the exact question and help", () => {
  const raw = lessonById("kas-doku")!.questions[4];
  const q = practiceQuestionView({
    id: raw.id, prompt: raw.prompt.tr, options: raw.options.map(({ tr }) => tr),
    answer: raw.answer, hint: raw.hint.tr, explanation: raw.explanation.tr, guidance: raw.guidance,
  });
  expect(q).toMatchObject(sarcomereQuestionSnapshot);
  const presentation = sourceQuestionPresentation(q)!;
  expect(presentation.figure).toEqual(sarcomereQuestionFigures.figure);
  expect(missingRequiredSourceVisuals(requiredSourceVisuals.get(q.id), presentation)).toEqual([]);
  expect(sourceQuestionPresentation({ ...q, answer: 0 })).toBeUndefined();
  expect(sourceQuestionPresentation({ ...q, hint: "Başka ipucu." })?.stepFigures).toBeUndefined();
});

it("keeps the measured A band and filaments the same size at both Z positions", () => {
  const solved = sarcomereQuestionFigures.stepFigures[1];
  const widths = solved.segments!.filter(({ from, to }) => from[1] === to[1])
    .map(({ from, to }) => to[0] - from[0]);
  const markers = solved.labels!.filter(({ text }) => text === "Z");
  const expected = [184, 115, 115, 115, 115, 184];
  expect(widths).toHaveLength(expected.length * 2);
  for (const [index, width] of widths.entries()) {
    expect(width).toBeCloseTo(expected[index % expected.length], 10);
  }
  expect(markers[1].at[0] - markers[0].at[0]).toBeGreaterThan(markers[3].at[0] - markers[2].at[0]);
  expect(sarcomereQuestionFigures.figure.labels?.map(({ text }) => text)).toEqual(["Z", "Z"]);
});
