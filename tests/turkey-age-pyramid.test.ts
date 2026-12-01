import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { sectionFigures } from "../src/learning/sectionFigures/registry";
import { turkeyAgeGroups, turkeyAgePyramidStages, turkeyAgePyramidTitle } from "../src/learning/turkeyAgePyramid";

it("reconciles both totals and uses one count scale for all eleven age rows", () => {
  expect(turkeyAgeGroups.reduce((total, row) => total + row.male, 0)).toBe(42_853_110);
  expect(turkeyAgeGroups.reduce((total, row) => total + row.female, 0)).toBe(42_811_834);
  expect(turkeyAgeGroups[0]).toEqual({ age: "0–9", male: 5_881_123, female: 5_586_348 });
  expect(turkeyAgeGroups[10]).toEqual({ age: "100+", male: 1_107, female: 6_525 });
  const figure = sectionFigures["nufus-piramitleri"][turkeyAgePyramidTitle];
  for (const [step, stage] of turkeyAgePyramidStages.entries()) {
    const bars = figure.draw(0, step).els.flatMap((element) => element.k === "poly" && element.fill ? [element.ps] : []);
    expect(bars).toHaveLength(stage.rows * 2);
    turkeyAgeGroups.slice(0, stage.rows).forEach((row, index) => {
      const m = bars[2 * index];
      const f = bars[2 * index + 1];
      expect(m[0][0] - m[1][0]).toBeCloseTo(row.male / 1_000_000, 10);
      expect(f[1][0] - f[0][0]).toBeCloseTo(row.female / 1_000_000, 10);
    });
  }
  const section = studyCheatSheet("detail-66")?.sections.find(({ figureTitle }) => figureTitle === turkeyAgePyramidTitle);
  expect(section?.table?.rows).toHaveLength(11);
  expect(section?.table?.rows[10]).toEqual(["100+", "1.107", "6.525"]);
});
