import { expect, it } from "vitest";
import { glassCells, lightGridExampleTitle, lightGridFigure, lightGridTitle, passingArea } from "../src/learning/lightPassingGrid";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { osymRows } from "../src/learning/osym";

it("matches the physical page and answer key for all forty 2019 mathematics records", () => {
  const pageKeys = ["EBCE", ["A", "B", "iptal", "B"], "BCC", "ADAA", "CDDA", "DEEC", "DCBC", "BDCD", "AEB", "CEDE", "BC"];
  const actual = osymRows.filter(({ y, e, test }) => y === 2019 && e === "TYT" && test === "Temel Matematik");
  expect(actual.map(({ q }) => q)).toEqual(Array.from({ length: 40 }, (_, index) => index + 1));
  expect(actual.map(({ a, physicalPage }) => [a, physicalPage]))
    .toEqual(pageKeys.flatMap((key, index) => [...key].map((answer) => [answer, 24 + index])));
  expect(actual[32]).toMatchObject({ q: 33, topic: "detail-222", a: "E" });
});

it("shows the patch intersection and keeps the common area when the back is flipped", () => {
  const original = glassCells();
  const flipped = glassCells(true);
  expect(original.filter(({ front }) => front)).toHaveLength(16);
  expect(original.filter(({ back }) => back)).toHaveLength(18);
  expect(original.filter(({ passing }) => passing)).toHaveLength(8);
  expect(flipped.filter(({ passing }) => passing)).toHaveLength(8);
  expect(original.every((cell, index) => !(cell.passing && flipped[index].passing))).toBe(true);
  expect(passingArea(35)).toEqual({ passing: 8, blocked: 28, unitArea: 1.25, area: 10 });
  expect(passingArea(56, true)).toEqual({ passing: 8, blocked: 28, unitArea: 2, area: 16 });
  for (const step of [0, 1, 2, 3]) {
    const shapes = lightGridFigure.draw(35, step).els;
    expect(shapes.filter(({ k }) => k === "poly")).toHaveLength(step === 0 ? 9 : 36);
    expect(shapes.filter(({ k }) => k === "text")).toHaveLength([4, 18, 8, 8][step]);
  }
  const sheet = studyCheatSheet("detail-222");
  expect(sheet?.examples.find(({ title }) => title === lightGridExampleTitle)?.stepFigures).toContain(lightGridTitle);
});
