import { expect, it } from "vitest";
import { lessonById } from "../src/domain/content";
import { practiceQuestionView } from "../src/learning/practiceQuestionView";
import { sourceQuestionPresentation } from "../src/learning/sourceExercises024";
import { requiredSourceVisuals } from "../src/learning/sourceVisualRequirements";
import { missingRequiredSourceVisuals } from "../src/learning/sourceVisualRevisions";
import { waterPassageFigures, waterPassageSnapshot } from "../src/learning/waterPassageEvidence";

it("keeps the original water-wave card and exposes the appropriate figures for its exact revisions", () => {
  const lesson = lessonById("su-dalgalari")!;
  const raw = lesson.questions[1];
  const q = practiceQuestionView({
    id: raw.id, prompt: raw.prompt.tr, options: raw.options.map(({ tr }) => tr),
    answer: raw.answer, hint: raw.hint.tr, explanation: raw.explanation.tr, guidance: raw.guidance,
  });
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
});

it("draws the solved intervals at one scale without exposing them in the stem or hint", () => {
  const [frequency, result] = waterPassageFigures.stepFigures;
  expect(frequency.labels?.map(({ text }) => text)).toContain("f₁ = f₂ = 5 Hz");
  expect(result.segments?.filter(({ from, to }) => from[1] === 242 && to[1] === 242)
    .map(({ from, to }) => to[0] - from[0])).toEqual([64, 32]);
  for (const figure of [waterPassageFigures.figure, waterPassageFigures.hintFigure]) {
    expect(figure.labels?.map(({ text }) => text)).not.toContain("4 cm");
    expect(figure.alt).not.toContain("4 cm");
  }
});
