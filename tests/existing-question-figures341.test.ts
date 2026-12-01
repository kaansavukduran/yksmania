import { expect, it } from "vitest";
import { lessonById } from "../src/domain/content";
import { localizedQuestionView, clarifiedQuestionView } from "../src/domain/questionPresentation";
import { resolvedGuidance } from "../src/learning/questionHelp";
import { sourceQuestionPresentation } from "../src/learning/sourceExercises024";
import { savedSourceVisuals, sourceVisualRevisions } from "../src/learning/sourceVisualRevisions";

function inputFor(raw: NonNullable<ReturnType<typeof lessonById>>["questions"][number]) {
  const q = localizedQuestionView(raw);
  const input = clarifiedQuestionView({
    id: q.id,
    prompt: q.prompt.tr,
    options: q.options.map(({ tr }) => tr),
    answer: q.answer,
    hint: q.hint.tr,
    explanation: q.explanation.tr,
    guidance: q.guidance,
  });
  return { ...input, guidance: resolvedGuidance(input) };
}

it("binds nine additional triangle figures to their current question, choices and three help stages", () => {
  const questions = lessonById("tyt-geo-dik-ucgen-031")!.questions;
  expect(questions).toHaveLength(10);
  for (const [index, raw] of questions.entries()) {
    const question = inputFor(raw);
    const visual = sourceQuestionPresentation(question)!;
    expect(visual.figure?.kind).toBe("geometry");
    expect(visual.hintFigure?.kind).toBe("geometry");
    expect(visual.stepFigures).toHaveLength(3);
    expect(sourceQuestionPresentation({ ...question, options: [...question.options].reverse() })).toBeUndefined();
    const old = sourceQuestionPresentation({ ...question, explanation: "Eski açıklama" });
    expect(old?.figure).toBe(visual.figure);
    expect(old?.stepFigures).toBeUndefined();
    const revisions = sourceVisualRevisions(question, visual);
    const saved = savedSourceVisuals(question, visual, revisions);
    expect(saved.stem).toBe(visual.figure);
    expect(saved.steps).toHaveLength(3);
    expect(savedSourceVisuals(question, visual, {}).stem).toBeUndefined();
    if (index === 2) {
      expect(visual.optionFigures?.map((option) =>
        option.kind === "geometry" ? option.labels?.map(({ text }) => text).join(", ") : null,
      )).toEqual(question.options);
      const shapes = visual.optionFigures?.map((option) => option.kind === "geometry" ? option.segments : null);
      expect(new Set(shapes?.map((shape) => JSON.stringify(shape))).size).toBe(1);
    }
  }
});

it("shows the exact water givens and the general rule before any numeric result is revealed", () => {
  const question = inputFor(lessonById("mol")!.questions[0]);
  const visual = sourceQuestionPresentation(question)!;
  const figure = visual.figure;
  if (figure?.kind !== "table") throw new Error("Expected the water sample table");
  expect(figure.rows.map(([, value]) => value)).toEqual(["36 g", "18 g/mol", "? mol"]);
  expect(figure.alt).not.toContain("2 mol");
  expect(visual.hintFigure?.alt).not.toContain("2 mol");
  expect(visual.stepFigures?.map((step) => step.kind)).toEqual(["table", "math", "math"]);
  expect(visual.stepFigures?.[0].alt).not.toContain("2 mol");
  expect(visual.stepFigures?.[1].alt).toContain("2 mol");
  expect(visual.stepFigures?.[2].alt).toContain("36 gram");
  expect(sourceQuestionPresentation({ ...question, answer: 0 })).toBeUndefined();
});
