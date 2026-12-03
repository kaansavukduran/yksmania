import { expect } from "vitest";
import { anaerobicEnergyFigure } from "../../src/learning/sectionFigures/anaerobicEnergyEvidenceFigure";
import { chemi } from "../../src/learning/sectionFigures/biologyFigures061Photo";
import { renderedFigureLayout, type El, type FigureDef, type V } from "../../src/learning/sectionFigures/figureKit";
import { inkBox, LABEL_FS, plateBox, SMALL_FS, textWidth } from "../../src/learning/sectionFigures/labelPlacement";
import { lactateFatesFigure } from "../../src/learning/sectionFigures/lactateFatesEvidenceFigure";
import { plantSystemsFigure, primaryTissuesFigure } from "../../src/learning/sectionFigures/meristemGrowthEvidenceFigures";
import { respirationInputsFigure, respirationPeasFigure } from "../../src/learning/sectionFigures/respirationPathEvidenceFigures";
import { respirationTransferFigure } from "../../src/learning/sectionFigures/respirationTransferEvidenceFigure";
import { peridermFigure, woodGrowthFigure } from "../../src/learning/sectionFigures/woodGrowthEvidenceFigures";

// These additions use the renderer's adaptive projection. The original
// fixed-frame models retain their explicit coordinate and label checks.
export const adaptiveBiologyFigures = new Set([
  anaerobicEnergyFigure, chemi, lactateFatesFigure, plantSystemsFigure, primaryTissuesFigure,
  respirationInputsFigure, respirationPeasFigure, respirationTransferFigure, peridermFigure, woodGrowthFigure,
]);

function geometryPoints(element: El): readonly V[] {
  switch (element.k) {
    case "poly": return element.ps;
    case "vec":
    case "seg": return [element.a, element.b];
    case "ball":
    case "circle": return [
      [element.c[0] - element.r, element.c[1] - element.r],
      [element.c[0] + element.r, element.c[1] + element.r],
    ];
    case "text": return [element.p];
    default: throw new Error(`Beklenmeyen şekil öğesi: ${element.k}`);
  }
}

export function expectAdaptiveLayout(def: FigureDef, elements: El[], context: string) {
  const { P, s, height, width, plan } = renderedFigureLayout(elements, def.maxHeight, Boolean(def.picks));
  expect(s, context).toBeGreaterThan(0);
  expect(height, context).toBeGreaterThan(0);
  for (const [index, element] of elements.entries()) {
    for (const point of geometryPoints(element)) {
      expect(point.every(Number.isFinite), context).toBe(true);
      const [x, y] = P(point);
      expect(x >= 0 && x <= width && y >= 0 && y <= height, context).toBe(true);
    }
    if (element.k !== "text" || !element.s.trim()) continue;
    const labelContext = `${context} / ${element.s}`;
    const label = plan.get(index);
    expect(label, labelContext).toBeDefined();
    if (!label || label.hidden && element.soft) continue;
    expect(label.hidden, labelContext).toBe(false);
    const font = element.small ? SMALL_FS : LABEL_FS;
    const weight = element.small ? 500 : element.bold ? 700 : 600;
    const measure = label.plate ? plateBox : inkBox;
    const box = measure(label.spot, textWidth(element.s, font, weight), font);
    expect(box.x0 >= 0 && box.x1 <= width && box.y0 >= 0 && box.y1 <= height, labelContext).toBe(true);
  }
}
