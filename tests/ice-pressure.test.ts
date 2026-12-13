import { pressureMatchTitle } from "../src/learning/pressureMatch";
import { expect, it } from "vitest";
import { ductPressureTitle } from "../src/learning/ductPressure";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { iceMeltingChange, icePressureExampleTitle, icePressureScaleTitle, snowyMountainPhotoTitle, snowFootprintPhotoTitle } from "../src/learning/icePressureObservations";
import { icePressureScaleFigure } from "../src/learning/sectionFigures/icePressureScaleFigure";

it("uses the local IAPWS slope for small added pressures near ordinary ice equilibrium", () => {
  expect(iceMeltingChange(0)).toBeCloseTo(0, 10);
  expect(iceMeltingChange(50)).toBeCloseTo(-0.0037132, 6);
  expect(iceMeltingChange(100)).toBeCloseTo(-0.0074263, 6);
});

it("wires the pressure example to the same decreasing graph in both readers", () => {
  const guide = studyGuide("basinc")!;
  const sheet = studyCheatSheet("detail-125")!;
  for (const reader of [guide, sheet]) {
    expect(reader.sections.slice(-5).map(({ figureTitle }) => figureTitle)).toEqual([
      icePressureScaleTitle,
      snowyMountainPhotoTitle,
      snowFootprintPhotoTitle,
      ductPressureTitle,
      pressureMatchTitle,
    ]);
  }
  expect(guide.examples.find(({ title }) => title === icePressureExampleTitle)?.steps[1].figureTitle).toBe(icePressureScaleTitle);
  expect(sheet.examples.find(({ title }) => title === icePressureExampleTitle)?.stepFigures?.[1]).toBe(icePressureScaleTitle);
  expect(icePressureScaleFigure.draw(100).readout[0]).toContain("−0,0074 °C");
});
