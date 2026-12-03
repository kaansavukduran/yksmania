import { expect, it } from "vitest";
import { argonNuclei, phaseNames, phaseParticleSupplement } from "../src/learning/mebiPhysicalStates";
import { mebiPhysicalStatesFigure } from "../src/learning/sectionFigures/mebiPhysicalStatesFigure";

it("preserves nuclei and total charge as the four particle diagrams move", () => {
  expect(phaseParticleSupplement.table.rows.map(([name]) => name)).toEqual(phaseNames);
  for (const time of [0, 0.5, 1, 2, 3, 4]) {
    phaseNames.forEach((_, phase) => {
      const frame = mebiPhysicalStatesFigure.draw(time, phase);
      const particles = frame.els.filter((element) => element.k === "circle");
      expect(particles).toHaveLength(phase === 3 ? argonNuclei + 4 : argonNuclei);
      const signs = frame.els.flatMap((element) => element.k === "text" ? [element.s] : []);
      expect(signs.filter((sign) => sign === "+")).toHaveLength(phase === 3 ? 4 : 0);
      expect(signs.filter((sign) => sign === "−")).toHaveLength(phase === 3 ? 4 : 0);
    });
  }
  expect(mebiPhysicalStatesFigure.draw(0, 1)).not.toEqual(mebiPhysicalStatesFigure.draw(1, 1));
});
