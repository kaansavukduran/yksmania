import { expect, it } from "vitest";
import { lessonById } from "../src/domain/content";
import { localizedQuestionView } from "../src/domain/questionPresentation";
import { practiceQuestionView } from "../src/learning/practiceQuestionView";
import { resolvedGuidance } from "../src/learning/questionHelp";
import { sourceQuestionPresentation } from "../src/learning/sourceExercises024";
import { areaDiagram, counts } from "../src/learning/areaSetFigures";
import { requiredSourceVisuals } from "../src/learning/sourceVisualRequirements";
import { missingRequiredSourceVisuals } from "../src/learning/sourceVisualRevisions";

it("counts the union once at all possible intersections, including the two endpoints", () => {
  for (let overlap = 0; overlap <= 16; overlap++) {
    const a = Array.from({ length: 18 }, (_, i) => i);
    const b = Array.from({ length: 16 }, (_, i) => 18 - overlap + i);
    expect(counts(18, 16, overlap)).toEqual({
      left: a.filter((x) => !b.includes(x)).length,
      right: b.filter((x) => !a.includes(x)).length,
      union: new Set([...a, ...b]).size,
    });
  }
});

it("measures the triangle from its actual vertices across the rail", () => {
  for (let x = 1; x <= 7; x++) {
    const { segments } = areaDiagram("triangle", "test", "", x);
    const [[ax, ay], [bx, by], [cx, cy]] = segments!
      .slice(0, 3)
      .map((line) => line.from);
    const scale = (bx - ax) / 8;
    expect(cx).toBe(ax + scale * x);
    expect(
      Math.abs((bx - ax) * (cy - ay) - (by - ay) * (cx - ax)) /
        (2 * scale ** 2),
    ).toBe(20);
  }
});

for (const [lesson, prefix, indices] of [
  ["hucre-organelleri", "cell-", [1, 2]],
  ["alan-donusumleri", "area-", [1, 2, 3, 4, 5]],
  ["kumeler", "kumeler-014-", [5, 6, 9]],
] as const)
  for (const index of indices)
    it(
      prefix + index + " binds the prompt separately from every solution step",
      () => {
        const id = prefix + index;
        const q = localizedQuestionView(
          lessonById(lesson)!.questions.find((item) => item.id === id)!,
        );
        const view = practiceQuestionView({
          id,
          prompt: q.prompt.tr,
          options: q.options.map((o) => o.tr),
          answer: q.answer,
          hint: q.hint.tr,
          explanation: q.explanation.tr,
          guidance: q.guidance,
        });
        const current = { ...view, guidance: resolvedGuidance(view) };
        const shown = sourceQuestionPresentation(current)!;
        expect(
          missingRequiredSourceVisuals(requiredSourceVisuals.get(id)!, shown),
        ).toEqual([]);
        expect(shown.stepFigures).toHaveLength(current.guidance!.steps.length);
        expect(
          sourceQuestionPresentation({
            ...current,
            prompt: current.prompt + "?",
          }),
        ).toBeUndefined();
        const old = sourceQuestionPresentation({
          ...current,
          hint: "Eski yardım",
        });
        expect(old?.figure).toEqual(shown.figure);
        expect(old?.hintFigure).toBeUndefined();
        expect(old?.stepFigures).toBeUndefined();
      },
    );

it("keeps every side, extension, right angle and label within the frame", () => {
  for (const kind of [
    "triangle",
    "pair",
    "parallel",
    "cut",
    "rectangle",
    "base",
    "outside",
    "double",
  ] as const) {
    const diagram = areaDiagram(kind, "", "");
    const [, , width, height] = diagram.viewBox;
    const points = diagram.segments!.flatMap((segment) => [
      segment.from,
      segment.to,
    ]);
    for (const [x, y] of points) {
      expect(x).toBeGreaterThan(0);
      expect(y).toBeGreaterThan(0);
      expect(x).toBeLessThan(width);
      expect(y).toBeLessThan(height);
    }
    for (const {
      at: [x, y],
    } of diagram.labels!) {
      expect(Math.min(x, width - x)).toBeGreaterThan(9);
      expect(Math.min(y, height - y)).toBeGreaterThan(6);
    }
  }
});
