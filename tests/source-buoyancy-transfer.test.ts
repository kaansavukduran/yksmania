import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { physicsFiguresFluidsCircuits } from "../src/learning/sectionFigures/physicsFiguresFluidsCircuits";
import { floatingDisplacement, sourceBuoyancyTransferFigures, toyDisplacementTitle, vestDisplacementTitle } from "../src/learning/sourceBuoyancyTransfer";

it("conserves weight across the water and density comparisons", () => {
  expect(floatingDisplacement(750)).toEqual({ cubicMetres: 0.075, litres: 75 });
  expect(floatingDisplacement(750, 1250)).toEqual({ cubicMetres: 0.06, litres: 60 });
  expect(floatingDisplacement(4.5).litres).toBeCloseTo(0.45);
  for (const density of [1000, 1100, 1250]) {
    expect(floatingDisplacement(750, density).cubicMetres * density * 10).toBeCloseTo(750);
  }
});

it("reveals the toy's calculations separately in both learning readers", () => {
  const model = sourceBuoyancyTransferFigures[toyDisplacementTitle];
  const read = (step: number) => model.draw(0, step).readout?.join(" ");
  expect(read(0)).not.toContain("4,5 N");
  expect(read(1)).toContain("4,5 N");
  expect(read(1)).not.toContain("0,45 L");
  expect(read(2)).toContain("0,00045 m³ = 0,45 L");
  for (const reader of [studyGuide("sivilarin-kaldirma-kuvveti"), studyCheatSheet("detail-126")]) {
    for (const title of [vestDisplacementTitle, toyDisplacementTitle]) {
      expect(reader?.sections.find((item) => item.title === title)?.figureTitle).toBe(title);
    }
  }
  const figures = physicsFiguresFluidsCircuits["sivilarin-kaldirma-kuvveti"];
  expect(figures[vestDisplacementTitle]).toBe(sourceBuoyancyTransferFigures[vestDisplacementTitle]);
  expect(figures[toyDisplacementTitle]).toBe(model);
});
