import { expect, it } from "vitest";
import {
  areaRatioExampleTitle, areaRatioModel, areaRatioTitle, ratioHeight, ratioWidth,
  triangleRadius, trigProjectionExampleTitle, trigProjectionModel, trigProjectionTitle,
} from "../src/learning/areaRatioTrigonometry";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { osymRows } from "../src/learning/osym";

it("splits the parabolic area without modifying the fixed triangle", () => {
  for (const a of [0.5, 1, 1.5, 2]) {
    const model = areaRatioModel(a);
    const dx = ratioWidth / 10_000;
    let upper = 0;
    for (let index = 0; index < 10_000; index += 1) {
      const midpoint = (index + 0.5) * dx;
      upper += (model.curve(midpoint) - model.line(midpoint)) * dx;
    }
    expect(upper).toBeCloseTo(model.upperArea, 6);
    expect(model.line(0)).toBe(ratioHeight);
    expect(model.line(ratioWidth)).toBe(0);
    expect(model.lowerArea).toBe(6);
    expect(model.ratio).toBeCloseTo(1 + 1.5 * a);
  }
});

it("uses collinear points and a perpendicular projection for the length ratio", () => {
  for (const angle of [40, 45, 50, 55, 60]) {
    const data = trigProjectionModel(angle);
    const { x, y, tangentHeight, rayDifference, horizontalDifference } = data;
    expect(Math.hypot(x, y)).toBeCloseTo(triangleRadius, 10);
    expect(y / x).toBeCloseTo(tangentHeight / triangleRadius, 10);
    expect(Math.hypot(triangleRadius - x, tangentHeight - y)).toBeCloseTo(rayDifference, 10);
    expect(horizontalDifference).toBeCloseTo(triangleRadius - x, 10);
    expect((tangentHeight + rayDifference) / (y + horizontalDifference)).toBeCloseTo(data.ratio, 10);
  }
  expect(trigProjectionModel(45).ratio).toBeCloseTo(Math.SQRT2, 10);
});

it("keeps the four question anchors and both solved sheet examples", () => {
  const rows = osymRows.filter(({ y, e, test, q }) => y === 2018 && e === "AYT" && test === "Matematik" && q >= 26 && q <= 29);
  expect(rows.map(({ q, a, physicalPage, topic }) => [q, a, physicalPage, topic])).toEqual([
    [26, "C", 32, "detail-479"], [27, "D", 32, "detail-470"], [28, "B", 32, "detail-471"], [29, "E", 32, "detail-469"],
  ]);
  expect(studyCheatSheet("detail-479")?.examples.find(({ title }) => title === areaRatioExampleTitle)?.stepFigures?.[0])
    .toBe(areaRatioTitle);
  expect(studyCheatSheet("detail-469")?.examples.find(({ title }) => title === trigProjectionExampleTitle)?.stepFigures?.[0])
    .toBe(trigProjectionTitle);
});
