import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { sectionFigures } from "../src/learning/sectionFigures/registry";
import { transpirationCases, transpirationConditionsTitle } from "../src/learning/transpirationConditions";

it("draws the selected level on the same curve as the five modeled values", () => {
  const figure = sectionFigures["stoma-nodul-mikoriza"][transpirationConditionsTitle];
  for (const [caseIndex, scenario] of transpirationCases.entries()) {
    for (const [level, value] of scenario.levels.entries()) {
      const { els } = figure.draw(level + 1, caseIndex);
      const [curve] = els.flatMap(el => el.k === "poly" && el.open ? [el.ps] : []);
      const [mark] = els.flatMap(el => el.k === "circle" && el.fill === "warn" ? [el.c] : []);
      expect(curve).toHaveLength(5);
      expect(curve[level]).toEqual(mark);
      expect(mark[1]).toBeCloseTo(209 * value - 274);
    }
  }
});

it("keeps external and internal carbon dioxide distinct and links all seven cases in both readers", () => {
  const factors = transpirationCases.map(entry => entry.axis);
  expect(factors).toEqual([
    "Hava sıcaklığı", "Rüzgâr", "Havanın nemi", "Işık şiddeti",
    "Dış ortamdaki CO₂", "Yaprak içi CO₂", "Toprakta kullanılabilir su",
  ]);
  for (const index of [2, 4, 5]) {
    const { levels } = transpirationCases[index];
    expect(levels).toEqual([...levels].sort((a, b) => b - a));
  }
  expect(transpirationCases[6].levels.slice(-2)).toEqual([0.82, 0.82]);
  for (const reader of [studyGuide("stoma-nodul-mikoriza"), studyCheatSheet("detail-350")]) {
    const section = reader?.sections.find(entry => entry.title === transpirationConditionsTitle);
    expect(section?.figureTitle).toBe(transpirationConditionsTitle);
    expect(section?.table?.rows.map(row => row[0])).toEqual(factors);
    expect(section?.table?.rowHeaders).toBe(true);
  }
});
