import { expect, it } from "vitest";
import { osymRows } from "../src/learning/osym";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { ballDistributions, chartComparison, chartOrderExampleTitle, chartOrderTitle, dualPieExampleTitle, dualPieTitle } from "../src/learning/tytChartComparisons";

it("compares curve heights at the same x, including their shared point", () => {
  const left = chartComparison(1);
  expect(left.heights).toEqual([Math.SQRT2, 1, 0.5]);
  expect(left.order).toBe("H < G < F");
  expect(chartComparison(2)).toEqual({ heights: [2, 2, 2], order: "F = G = H" });
  const right = chartComparison(3);
  expect(right.heights).toEqual([Math.sqrt(6), 3, 4.5]);
  expect(right.order).toBe("F < G < H");
});

it("derives both diagrams and the per-item comparison from one input", () => {
  for (const [input, order] of [[1, "A = C < B"], [2, "C < A = B"], [3, "C < B < A"], [4, "C < B < A"]] as const) {
    const result = ballDistributions(input);
    expect(result.countAngles).toEqual([108, 72, 180]);
    const totalMass = result.masses.reduce((a, b) => a + b, 0);
    expect(result.massAngles.reduce((a, b) => a + b, 0)).toBeCloseTo(360);
    result.massAngles.forEach((angle, index) => {
      expect(angle / result.countAngles[index] * totalMass / 40).toBeCloseTo(result.units[index]);
    });
    expect(result.order).toBe(order);
  }
  expect(ballDistributions(3)).toMatchObject({ masses: [36, 16, 20], massAngles: [180, 80, 100] });
});

it("keeps the booklet test identity and exact pages for the six audited questions", () => {
  const anchors = osymRows.filter(({ y, e, subject, q }) => y === 2018 && e === "TYT" && subject === "tyt-matematik" &&
    [13, 14, 15, 20, 21, 22].includes(q));
  expect(anchors.map(({ q, physicalPage, a }) => [q, physicalPage, a])).toEqual([
    [13, 25, "C"], [14, 25, "A"], [15, 25, "B"], [20, 27, "E"], [21, 27, "E"], [22, 27, "A"],
  ]);
  expect(anchors[2]).toMatchObject({ topic: null, topic2: null, scopeNote: expect.stringContaining("AYT Fonksiyonlar") });
  expect(studyCheatSheet("detail-220")?.examples.find(({ title }) => title === chartOrderExampleTitle)?.stepFigures?.[0])
    .toBe(chartOrderTitle);
  expect(studyCheatSheet("detail-225")?.examples.find(({ title }) => title === dualPieExampleTitle)?.stepFigures?.[0])
    .toBe(dualPieTitle);
});
