import { expect, it } from "vitest";
import { hydrideBoilingSupplement, hydridePeriods, hydrideSeries } from "../src/learning/mebiHydrideBoiling";
import { hydrideBoilingFigure } from "../src/learning/sectionFigures/hydrideBoilingFigure";

it("keeps the twelve normal boiling points, axis units, and common plotting scale", () => {
  expect(hydridePeriods).toEqual([2, 3, 4, 5]);
  expect(hydrideSeries.map(({ points }) => points)).toEqual([
    [["NH₃", -33], ["PH₃", -88], ["AsH₃", -63], ["SbH₃", -17]],
    [["H₂O", 100], ["H₂S", -60], ["H₂Se", -41], ["H₂Te", -2]],
    [["HF", 20], ["HCl", -85], ["HBr", -67], ["HI", -35]],
  ]);
  expect(hydrideBoilingSupplement.table.rows[3]).toEqual(["5", "SbH₃ · −17 °C", "H₂Te · −2 °C", "HI · −35 °C"]);
  expect(hydrideBoilingFigure.draw(0, 0).els.filter(({ k }) => k === "circle")).toHaveLength(12);
  hydrideSeries.forEach(({ points }, index) => {
    const frame = hydrideBoilingFigure.draw(0, index + 1);
    const centers = frame.els.flatMap((element) => element.k === "circle" && "c" in element ? [element.c] : []);
    centers.forEach(([x], periodIndex) => expect(x).toBeCloseTo([1, 3.1, 5.2, 7.3][periodIndex], 10));
    expect(centers.map(([, y]) => Math.round(y * 37))).toEqual(points.map(([, temperature]) => temperature));
    expect(frame.readout).toHaveLength(1);
  });
});
