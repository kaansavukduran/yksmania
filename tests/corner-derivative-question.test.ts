import { expect, it } from "vitest";
import { lessonById } from "../src/domain/content";
import { localizedQuestionView } from "../src/domain/questionPresentation";
import { practiceQuestionView } from "../src/learning/practiceQuestionView";
import { resolvedGuidance } from "../src/learning/questionHelp";
import { sourceQuestionPresentation } from "../src/learning/sourceExercises024";
import { requiredSourceVisuals } from "../src/learning/sourceVisualRequirements";

it("draws the exact absolute-value stem and gives different figures to the three solution steps", () => {
  const raw = localizedQuestionView(lessonById("turev-teget")!.questions[3]);
  const question = practiceQuestionView({
    id: raw.id, passage: raw.passage?.tr, prompt: raw.prompt.tr,
    options: raw.options.map(({ tr }) => tr), answer: raw.answer,
    hint: raw.hint.tr, explanation: raw.explanation.tr, guidance: raw.guidance,
  });
  const presented = { ...question, guidance: resolvedGuidance(question) };
  const view = sourceQuestionPresentation(presented);
  const figure = view?.figure;
  if (figure?.kind !== "geometry") throw new Error("Expected the preserved absolute-value question");
  const [left, right] = figure.segments!.slice(-2);
  const slope = ({ from, to }: typeof left) => (from[1] - to[1]) / (to[0] - from[0]);
  expect(slope(left)).toBeCloseTo(-1, 12);
  expect(slope(right)).toBeCloseTo(1, 12);
  expect(left.to).toEqual(right.from);
  expect(view?.hintFigure?.alt).not.toMatch(/yoktur|süreklidir|eşit değildir/);
  expect(view?.stepFigures?.map(({ title, kind }) => [title, kind])).toEqual([
    ["İki eğimi karşılaştır", "geometry"], ["Ortak noktayı oku", "geometry"], ["Süreklilik ile türevi ayır", "math"],
  ]);
  expect(requiredSourceVisuals.get("dt-4")).toEqual({ stem: true, hint: true, stepIndexes: [0, 1, 2] });
  expect(sourceQuestionPresentation({ ...presented, answer: 0 })).toBeUndefined();
  const previousHelp = sourceQuestionPresentation({ ...presented, explanation: "Önceki çözüm metni" });
  expect(previousHelp?.figure).toBe(figure);
  expect(previousHelp?.hintFigure).toBeUndefined();
  expect(previousHelp?.stepFigures).toBeUndefined();
});
