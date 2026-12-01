import { expect, it } from "vitest";
import { lessonById } from "../src/domain/content";
import { localizedQuestionView, clarifiedQuestionView } from "../src/domain/questionPresentation";
import { resolvedGuidance } from "../src/learning/questionHelp";
import { sourceQuestionPresentation } from "../src/learning/sourceExercises024";
import { savedSourceVisuals, sourceVisualRevisions } from "../src/learning/sourceVisualRevisions";

it.each([
  { index: 6, labels: ["2", "7"], solution: ["2", "7", "5"], span: 5 },
  { index: 7, labels: ["2"], solution: ["−2", "2", "6", "4", "4"], span: 4 },
])("keeps the absolute-value presentation and saved snapshot tied to its revision ($index)", ({ index, labels, solution, span }) => {
  const raw = localizedQuestionView(lessonById("tyt-mat-mutlak-deger-kaynak-038")!.questions[index]);
  const input = clarifiedQuestionView({
    id: raw.id,
    prompt: raw.prompt.tr,
    options: raw.options.map(({ tr }) => tr),
    answer: raw.answer,
    hint: raw.hint.tr,
    explanation: raw.explanation.tr,
    guidance: raw.guidance,
  });
  const question = { ...input, guidance: resolvedGuidance(input) };
  const visual = sourceQuestionPresentation(question)!;
  if (visual.figure?.kind !== "geometry" || visual.hintFigure?.kind !== "geometry" || visual.stepFigures?.[1].kind !== "geometry") throw new Error("Expected all three number-line stages");
  expect(visual.figure.labels?.map(({ text }) => text)).toEqual(labels);
  expect(visual.stepFigures[1].labels?.map(({ text }) => text)).toEqual(solution);
  expect(visual.hintFigure.segments?.filter(({ emphasis, from, to }) => emphasis && from[1] === to[1]).map(({ from, to }) => to[0] - from[0])).toEqual(index === 6 ? [span * 20] : [span * 20, span * 20]);
  expect(sourceQuestionPresentation({ ...question, options: [...question.options].reverse() })).toBeUndefined();
  expect(sourceQuestionPresentation({ ...question, explanation: "Eski açıklama" })?.stepFigures).toBeUndefined();
  const revisions = sourceVisualRevisions(question, visual);
  expect(savedSourceVisuals(question, visual, {}).stem).toBeUndefined();
  expect(savedSourceVisuals(question, visual, revisions).steps).toEqual(visual.stepFigures);
});
