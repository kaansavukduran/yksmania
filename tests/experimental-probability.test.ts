import { expect, it } from "vitest";
import { experimentalProbabilityTitle, percentOfThrows, trialSeries } from "../src/learning/experimentalProbability";
import { trialFigure } from "../src/learning/sectionFigures/experimentalProbabilityFigure";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";

it("uses two repeatable cumulative series without claiming either must converge monotonically", () => {
  expect(trialSeries.map((series) => [10, 25, 50, 100].map((n) => series[n - 1].heads))).toEqual([
    [5, 11, 25, 48], [2, 7, 21, 45],
  ]);
  for (const series of trialSeries) {
    expect(series).toHaveLength(100);
    series.forEach(({ throws, heads }, i) => {
      expect(throws).toBe(i + 1);
      expect([0, 1]).toContain(heads - (series[i - 1]?.heads ?? 0));
    });
  }
  expect([10, 25, 50, 100].map((n) => percentOfThrows(trialSeries[0][n - 1]))).toEqual([50, 44, 50, 48]);
});

it("plots each observed ratio and preserves the fair-model line in both series", () => {
  for (const step of [0, 1]) {
    for (let n = 10; n <= 100; n += 5) {
      const frame = trialFigure.draw(n, step);
      const graph = frame.els.find((el) => el.k === "poly");
      if (graph?.k !== "poly") throw Error("Missing time series");
      expect(graph.ps).toHaveLength(n);
      const rate = trialSeries[step][n - 1].heads / n * 100;
      expect(graph.ps.at(-1)?.[0]).toBeCloseTo(n / 10);
      expect(graph.ps.at(-1)?.[1]).toBeCloseTo(rate / 17);
      expect(frame.readout?.[1]).toContain("1/2 = %50");
    }
  }
  expect(studyCheatSheet("topic-tyt-mat-olasilik-kaynak-036")?.sections).toContainEqual(expect.objectContaining({
    figureTitle: experimentalProbabilityTitle,
    table: expect.objectContaining({ rows: expect.arrayContaining([["25", "11/25 · %44", "7/25 · %28"]]) }),
  }));
});
