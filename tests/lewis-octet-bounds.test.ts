import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { berylliumLewisStep, mebiLewisSymbolsTitle, octetBoundaryCount, octetBoundaryExamples, octetBoundsTitle } from "../src/learning/lewisOctetBounds";
import { chemistryFiguresLewis } from "../src/learning/sectionFigures/chemistryFiguresLewis";

const lessonId = "kimyasal-turler-lewis";
const figures = chemistryFiguresLewis[lessonId];

it("draws the actual BF3 and gaseous BeH2 bonds without adding electrons", () => {
  expect(octetBoundaryExamples.map(octetBoundaryCount)).toEqual([
    { budget: 24, shared: 6, lone: 18 }, { budget: 4, shared: 4, lone: 0 },
  ]);
  for (const [index, [bonds, points]] of [[3, 18], [2, 0]].entries()) {
    const { els } = figures[octetBoundsTitle].draw(0, index);
    expect(els.filter(({ k }) => k === "seg")).toHaveLength(bonds);
    expect(els.filter(({ k }) => k === "ball")).toHaveLength(points);
  }
  expect(figures[berylliumLewisStep].draw(0, 0).readout?.[1]).toContain("Be çevresi 4, her H çevresi 2");
  const symbols = figures[mebiLewisSymbolsTitle].draw(0, 0).els;
  expect(symbols.filter(({ k }) => k === "text")).toHaveLength(4);
  expect(symbols.filter(({ k }) => k === "ball")).toHaveLength(10);
});

it("connects the three source comparisons to the same topics and worked step", () => {
  const guide = studyGuide(lessonId)!;
  const sheet = studyCheatSheet("detail-152")!;
  for (const view of [guide, sheet]) {
    expect(view.sections.map(({ figureTitle }) => figureTitle)).toEqual(expect.arrayContaining([
      octetBoundsTitle, mebiLewisSymbolsTitle, "Radikal: yükten farklı bir soru",
    ]));
  }
  expect(sheet.examples.some(({ stepFigures }) => stepFigures?.includes(berylliumLewisStep))).toBe(true);
});
