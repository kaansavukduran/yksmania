import { expect, it } from "vitest";
import { populationSeries, populationSeriesTitle } from "../src/learning/populationSeries";
import { populationSeriesFigure } from "../src/learning/sectionFigures/populationSeriesFigure";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";

it("places each selected year at the source count and at its own 1990 index", () => {
  expect(populationSeries.map(({ year }) => year)).toEqual(Array.from({ length: 35 }, (_, i) => 1990 + i));
  for (const { year, turkey, world } of populationSeries) {
    const x = (year - 1990) / 4;
    const points = (step: number) => populationSeriesFigure.draw(year, step).els.filter((element) => element.k === "pt").map(({ p }) => p);
    expect(points(0)[0][0]).toBe(x);
    expect(points(0)[0][1]).toBeCloseTo(turkey * 0.000000063, 10);
    expect(points(1)[0][1]).toBeCloseTo(world * 0.00000000063, 10);
    expect(points(2)).toHaveLength(2);
    expect(points(2)[0][1]).toBeCloseTo((turkey / 56_015_628 - 1) * 9.2, 10);
    expect(points(2)[1][1]).toBeCloseTo((world / 5_298_962_018 - 1) * 9.2, 10);
  }
});

it("reads the selected source years with their exact counts in the separate sheet", () => {
  const sheet = studyCheatSheet("detail-327")!;
  expect(sheet.sections.find(({ figureTitle }) => figureTitle === populationSeriesTitle)?.table?.rows).toEqual([
    ["1990", "56.015.628", "5.298.962.018", "100", "100"],
    ["2000", "65.425.961", "6.161.528.496", "116,8", "116,28"],
    ["2010", "73.142.150", "7.000.860.073", "130,57", "132,12"],
    ["2020", "83.384.680", "7.853.863.139", "148,86", "148,22"],
    ["2024", "85.518.661", "8.140.897.523", "152,67", "153,63"],
  ]);
});
