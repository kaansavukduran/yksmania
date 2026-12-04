import { expect, it } from "vitest";
import { capacity, carryingTimeTitle, logisticWeek } from "../src/learning/carryingCapacityTimeEvidence";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { agePyramidTitle, agePyramids, youthShare } from "../src/learning/populationAgeEvidence";
import { sectionFigures } from "../src/learning/sectionFigures/registry";
import { exponentialComparisonTitle, logSurvivalFraction, survivalCohortTitle, survivalTypes } from "../src/learning/survivalCohortEvidence";

it("keeps quantitative figures and the comparison of J and S in both readers", () => {
  for (const reader of [studyGuide("ekoloji-populasyon"), studyCheatSheet("detail-327")]) {
    for (const title of [survivalCohortTitle, exponentialComparisonTitle, carryingTimeTitle, agePyramidTitle]) {
      expect(reader?.sections.find(section => section.title === title)?.figureTitle).toBe(title);
    }
  }
});

it("uses positive log coordinates and constant age-step survival for Tip II", () => {
  expect(logSurvivalFraction(1)).toBe(0);
  expect(logSurvivalFraction(10)).toBeCloseTo(1 / 3);
  expect(logSurvivalFraction(100)).toBeCloseTo(2 / 3);
  expect(logSurvivalFraction(1000)).toBe(1);
  for (const [age, expected] of [1000, 600, 360, 216].entries()) {
    expect(survivalTypes[1].counts[age]).toBeCloseTo(expected, 10);
  }
  for (const { counts } of survivalTypes) {
    expect(counts.every(count => count > 0)).toBe(true);
  }
});

it("moves toward the same carrying capacity from either side and peaks at half the capacity", () => {
  expect(logisticWeek(0, 8).size).toBe(8);
  expect(logisticWeek(0, 160).size).toBe(160);
  expect(logisticWeek(10, 8).size).toBeLessThan(capacity);
  expect(logisticWeek(10, 160).size).toBeGreaterThan(capacity);
  expect(logisticWeek(10, 8).rate).toBeGreaterThan(0);
  expect(logisticWeek(10, 160).rate).toBeLessThan(0);
  expect(logisticWeek(0, 60).rate).toBeCloseTo(16.5);
  expect(logisticWeek(0, 120).rate).toBe(0);
});

it("keeps the age-pyramid axis scale and populations comparable", () => {
  expect(agePyramids.map((_, i) => youthShare(i))).toEqual([
    { total: 1000, youth: 300, percent: 30 },
    { total: 1000, youth: 175, percent: 17.5 },
    { total: 1000, youth: 110, percent: 11 },
  ]);
  const figure = sectionFigures["ekoloji-populasyon"][agePyramidTitle];
  for (const [index] of agePyramids.entries()) {
    const frame = figure.draw(0, index);
    const labels = frame.els.flatMap(element => element.k === "text" ? [element.s] : []);
    for (const tick of ["0", "80", "160"]) expect(labels.filter(label => label === tick)).toHaveLength(2);
  }
});
