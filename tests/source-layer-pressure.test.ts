import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { layerContributions, oilColumnTitle, oilWaterDepthTitle, openOilColumn } from "../src/learning/sourceLayerPressure";

it("adds only the appropriate oil and water depths", () => {
  expect(layerContributions(0)).toEqual({ oilHeight: 0, oilKPa: 0, waterKPa: 4, gauge: 4 });
  expect(layerContributions(30)).toEqual({ oilHeight: 0.3, oilKPa: 2.4, waterKPa: 4, gauge: 6.4 });
  expect(layerContributions(50).gauge).toBe(8);
});

it("conserves the water volume and compares equal depths in the same connected liquid", () => {
  for (let oil = 10; oil <= 40; oil += 5) {
    const { oilHeight, waterHeight, oilKPa, leftWaterLevel, rightWaterLevel } = openOilColumn(oil);
    expect(rightWaterLevel - leftWaterLevel).toBeCloseTo(waterHeight);
    expect(rightWaterLevel + leftWaterLevel).toBeCloseTo(0.68);
    expect(800 * oilHeight).toBeCloseTo(1000 * waterHeight);
    expect(oilKPa).toBeCloseTo(10 * waterHeight);
  }
  expect(openOilColumn(25)).toMatchObject({ oilHeight: 0.25, waterHeight: 0.2, oilKPa: 2 });
});

it("uses the two exact source models in both lessons and paper examples", () => {
  const guide = studyGuide("basinc");
  const sheet = studyCheatSheet("detail-125");
  for (const [exampleTitle, figureTitle] of [
    ["Yağı ve suyu ayrı çarp", oilWaterDepthTitle],
    ["Yağın taşıdığı basıncı suyla eşleştir", oilColumnTitle],
  ]) {
    const step = guide?.examples.find(({ title }) => title === exampleTitle)?.steps[0];
    expect(typeof step === "object" ? step.figureTitle : undefined).toBe(figureTitle);
    expect(sheet?.examples.find(({ title }) => title === exampleTitle)?.stepFigures?.[0]).toBe(figureTitle);
  }
});
