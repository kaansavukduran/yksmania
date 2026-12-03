import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { dormancyComparisonTitle, dormancyRounds, germinationFactorsTitle } from "../src/learning/germinationConditions";
import { studyGuide } from "../src/learning/guides";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

const lesson = "bitkilerde-dollenme-cimlenme";

it("adds water to both live seeds before ending dormancy in the second", () => {
  const figure = sectionFigures[lesson][dormancyComparisonTitle];
  expect(figure.steps).toEqual(["Kuru ortam", "Yeterli su", "Dormansi bitti"]);
  expect(dormancyRounds.map(round => round.roots)).toEqual([[false, false], [true, false], [true, true]]);
  for (const [index, round] of dormancyRounds.entries()) {
    const frame = figure.draw(0, index);
    const roots = frame.els.filter(el => el.k === "poly" && el.tone === "a");
    expect(roots).toHaveLength(round.roots.filter(Boolean).length);
    expect(frame.readout).toEqual([round.detail]);
  }
});

it("introduces water, temperature and oxygen in a semantically structured comparison", () => {
  for (const reader of [studyGuide(lesson), studyCheatSheet("detail-356")]) {
    const factors = reader?.sections.find(section => section.title === germinationFactorsTitle);
    expect(factors?.table?.rows.map(row => row[0])).toEqual(["Sıcaklık", "Su", "Oksijen"]);
    expect(factors?.table?.rowHeaders).toBe(true);
    expect(reader?.sections.filter(section => section.title === dormancyComparisonTitle).map(section => section.figureTitle)).toEqual([dormancyComparisonTitle]);
  }
});
