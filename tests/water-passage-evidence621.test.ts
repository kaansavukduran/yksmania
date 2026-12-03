import { expect, it } from "vitest";
import { lessonById } from "../src/domain/content";
import { previousHelpPanelCount, resolvedGuidance } from "../src/learning/questionHelp";
import { practiceQuestionView } from "../src/learning/practiceQuestionView";
import { sourceQuestionPresentation } from "../src/learning/sourceExercises024";
import { requiredSourceVisuals } from "../src/learning/sourceVisualRequirements";
import { missingRequiredSourceVisuals } from "../src/learning/sourceVisualRevisions";
import { waterPassageFigures, waterPassageSnapshot } from "../src/learning/waterPassageEvidence";

it("keeps the original water-wave card and exposes the appropriate figures for its exact revisions", () => {
  const lesson = lessonById("su-dalgalari")!;
  const raw = lesson.questions[1];
  const original = practiceQuestionView({
    id: raw.id, prompt: raw.prompt.tr, options: raw.options.map(({ tr }) => tr),
    answer: raw.answer, hint: raw.hint.tr, explanation: raw.explanation.tr, guidance: raw.guidance,
  });
  expect(raw.guidance).toBeUndefined();
  expect(previousHelpPanelCount(original)).toBe(1);
  const q = { ...original, guidance: resolvedGuidance(original) };
  expect(q.guidance?.steps).toHaveLength(3);
  expect(q.id).toBe(waterPassageSnapshot.id);
  expect(q.prompt).toBe("Durgun iki bölgede v₁=40, v₂=20 cm/s. Aynı kaynağın ilk dalga boyu 8 cm. İkinci dalga boyu?");
  expect(q.options).toEqual(["16 cm", "2 cm", "20 cm", "4 cm", "8 cm"]);
  expect(q.answer).toBe(3);
  expect(q.options[q.answer]).toBe("4 cm");
  const presentation = sourceQuestionPresentation(q)!;
  expect(presentation.figure).toEqual(waterPassageFigures.figure);
  expect(missingRequiredSourceVisuals(requiredSourceVisuals.get(q.id), presentation)).toEqual([]);
  expect(sourceQuestionPresentation({ ...q, answer: 0 })).toBeUndefined();
  expect(sourceQuestionPresentation({ ...q, hint: "Farklı bir ipucu." })?.stepFigures).toBeUndefined();
  const reordered = { ...q.guidance!, steps: [...q.guidance!.steps].reverse() };
  expect(sourceQuestionPresentation({ ...q, guidance: reordered })?.stepFigures).toBeUndefined();
});

it("draws the solved intervals at one scale without exposing them in the stem or hint", () => {
  const [ratio, result, check] = waterPassageFigures.stepFigures;
  if (ratio.kind !== "geometry" || result.kind !== "geometry" || check.kind !== "table")
    throw new Error("Unexpected wave figure type");
  expect(ratio.labels?.map(({ text }) => text)).toContain("v₂ / v₁ = 20 / 40");
  expect(check.rows.map(row => row[2])).toEqual(["5 Hz", "5 Hz"]);
  expect(result.segments?.filter(({ from, to }) => from[1] === 242 && to[1] === 242)
    .map(({ from, to }) => to[0] - from[0])).toEqual([64, 32]);
  for (const figure of [waterPassageFigures.figure, waterPassageFigures.hintFigure]) {
    expect(figure.labels?.map(({ text }) => text)).not.toContain("4 cm");
    expect(figure.alt).not.toContain("4 cm");
  }
});
