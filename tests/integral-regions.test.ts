import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import {
  integralBounds, integralBoundsExampleTitle, integralBoundsTitle,
  integralRegions, integralRegionsExampleTitle, integralRegionsTitle,
} from "../src/learning/integralRegions";
import { osymRows } from "../src/learning/osym";

it("keeps the same sample heights while the area changes inside the bounds", () => {
  for (const [fraction, area] of [[0.25, 5.5], [0.5, 6], [0.75, 6.5]]) {
    const bounds = integralBounds(fraction);
    expect(bounds.points.filter(([x]) => Number.isInteger(x))).toEqual([[0, 1], [1, 3], [2, 5]]);
    expect(bounds.points.every(([, y], index) => index === 0 || y > bounds.points[index - 1][1])).toBe(true);
    expect(bounds).toMatchObject({ area, lower: 4, upper: 8 });
  }
});

it("draws three disjoint regions with exact areas and cancels the common contribution", () => {
  for (const height of [2, 3, 4, 5]) {
    const model = integralRegions(height);
    for (const [index, region] of model.regions.entries()) {
      const twiceArea = region.reduce((sum, [x, y], point) => {
        const [nextX, nextY] = region[(point + 1) % region.length];
        return sum + x * nextY - nextX * y;
      }, 0);
      expect(Math.abs(twiceArea) / 2).toBeCloseTo(model.areas[index], 10);
    }
    const [a1, a2, a3] = model.areas;
    expect(a1 + a2).toBeCloseTo(-model.firstIntegral, 10);
    expect(a2 + a3).toBeCloseTo(model.secondIntegral, 10);
    expect(a3 - a1).toBeCloseTo(model.sum, 10);
    expect(model.sum).toBe(2 * height - 4);
  }
});

it("keeps exact question and sheet links, including the historical method marker", () => {
  const source = (number: number) => osymRows.find(({ y, e, test, q }) => y === 2018 && e === "AYT" && test === "Matematik" && q === number);
  expect(source(23)).toMatchObject({ a: "C", physicalPage: 31, topic: "detail-478" });
  expect(source(24)).toMatchObject({ a: "B", physicalPage: 31, topicNote: "kısmi integrasyon · tarihsel soru" });
  expect(source(25)).toMatchObject({ a: "B", physicalPage: 31, topic: "detail-479" });
  expect(studyCheatSheet("detail-478")?.examples.find(({ title }) => title === integralBoundsExampleTitle)?.stepFigures?.[0])
    .toBe(integralBoundsTitle);
  expect(studyCheatSheet("detail-479")?.examples.find(({ title }) => title === integralRegionsExampleTitle)?.stepFigures?.[0])
    .toBe(integralRegionsTitle);
});
