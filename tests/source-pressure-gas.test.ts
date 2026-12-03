import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { gasVesselComparisonTitle, heatingComparison, measuredGasKPa, measurementInstrumentsTitle, waterManometerTitle } from "../src/learning/sourcePressureGas";

it("uses the sign of the liquid levels and the boundary instead of the tube side", () => {
  expect([0, 1, 2].map((mode) => measuredGasKPa(15, mode).absolute)).toEqual([101.5, 98.5, 1.5]);
  for (const height of [0, 15, 30]) {
    const high = measuredGasKPa(height, 0);
    const low = measuredGasKPa(height, 1);
    expect(high.absolute + low.absolute).toBe(200);
    expect(high.difference).toBe(measuredGasKPa(height, 2).absolute);
  }
});

it("holds the correct variable fixed for the rigid vessel and movable piston", () => {
  expect(heatingComparison(450)).toEqual({ rigidPressure: 150, rigidVolume: 2, pistonPressure: 100, pistonVolume: 3 });
  for (const temp of [300, 450, 600]) {
    const { rigidPressure, rigidVolume, pistonPressure, pistonVolume } = heatingComparison(temp);
    expect(rigidPressure * rigidVolume / temp).toBeCloseTo(pistonPressure * pistonVolume / temp);
  }
});

it("links both models and the instrument table in lesson and cheat sheet", () => {
  for (const reader of [studyGuide("basinc"), studyCheatSheet("detail-125")]) {
    for (const title of [waterManometerTitle, gasVesselComparisonTitle]) {
      expect(reader?.sections.find((section) => section.title === title)?.figureTitle).toBe(title);
    }
    expect(reader?.sections.find(({ title }) => title === measurementInstrumentsTitle)?.table?.rows.map((row) => row[1])).toEqual(["Barometre", "Altimetre", "Batimetre", "Manometre"]);
  }
});
