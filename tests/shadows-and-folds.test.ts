import { expect, it } from "vitest";
import { osymRows } from "../src/learning/osym";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { doubleShadows, equalShadowsExampleTitle, equalShadowsTitle, foldRegions, layeredFoldExampleTitle, layeredFoldTitle } from "../src/learning/shadowsAndFolds";

it("keeps both rays collinear with the stick tip in every available position", () => {
  for (const x of [2, 3, 4, 5, 6, 7, 8]) {
    const shadow = doubleShadows(x);
    expect(4 - 4 * x / shadow.rightEnd).toBeCloseTo(2, 12);
    expect(6 * (x - shadow.leftEnd) / (12 - shadow.leftEnd)).toBeCloseTo(2, 12);
    expect(shadow.leftward === shadow.rightward).toBe(x === 4);
  }
  expect(doubleShadows(4)).toEqual({ leftward: 4, rightward: 4, leftEnd: 0, rightEnd: 8 });
});

it("preserves original area by weighting four visible regions with their layer counts", () => {
  for (const fold of [2, 3, 4]) {
    const regions = foldRegions(fold);
    expect(regions.map(({ layers }) => layers)).toEqual([1, 2, 4, 2]);
    expect(regions.reduce((sum, { width, height, layers }) => sum + width * height * layers, 0)).toBe(88);
    expect(regions.reduce((sum, { width, height }) => sum + width * height, 0)).toBe((11 - fold) * 6);
  }
  expect(foldRegions(3).map(({ width, height }) => width * height)).toEqual([20, 12, 6, 10]);
});

it("keeps the official source records and both studied figures in the sheets", () => {
  const rows = osymRows.filter(({ y, e, test, q }) => y === 2018 && e === "TYT" && test === "Temel Matematik" && (q === 31 || q === 34));
  expect(rows.map(({ q, physicalPage, a }) => [q, physicalPage, a])).toEqual([[31, 30, "C"], [34, 31, "D"]]);
  expect(studyCheatSheet("topic-tyt-geo-eslik-benzerlik-031")?.examples.find(({ title }) => title === equalShadowsExampleTitle)?.stepFigures?.[0]).toBe(equalShadowsTitle);
  expect(studyCheatSheet("topic-tyt-geo-paralelkenar-ozel-dortgenler-032")?.examples.find(({ title }) => title === layeredFoldExampleTitle)?.stepFigures?.[1]).toBe(layeredFoldTitle);
});
