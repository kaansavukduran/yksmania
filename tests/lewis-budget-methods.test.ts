import { expect, it } from "vitest";
import { builtInCheatSheets, studyCheatSheet } from "../src/learning/cheatsheetContent";
import { lessonGuides, studyGuide } from "../src/learning/guides";
import { ammoniumLewisStep, carbonDioxideLewisStep, lewisIonCounts, lewisQuickMethod, lewisStructureComparisonTitle, waterLewisStep } from "../src/learning/lewisBudgetMethods";
import { chemistryFiguresLewis } from "../src/learning/sectionFigures/chemistryFiguresLewis";

const lessonId = "kimyasal-turler-lewis";
const figures = chemistryFiguresLewis[lessonId];

it("separates Lewis dots from whole-ion electrons and keeps old reader positions", () => {
  const original = lessonGuides.get(lessonId)!;
  const lesson = studyGuide(lessonId)!;
  const originalSheet = builtInCheatSheets.get("detail-152")!;
  const sheet = studyCheatSheet("detail-152")!;
  expect(lesson.sections.slice(0, original.sections.length).map(({ title }) => title)).toEqual(original.sections.map(({ title }) => title));
  expect(sheet.sections.slice(1, originalSheet.sections.length + 1).map(({ title }) => title)).toEqual(originalSheet.sections.map(({ title }) => title));
  expect(lesson.quickReference).toEqual(lewisQuickMethod);
  expect(sheet.sections[0].table?.rows).toHaveLength(7);
  const expected = [["Na⁺", "1", "0", "10"], ["Mg²⁺", "2", "0", "10"], ["Cl⁻", "7", "8", "18"], ["S²⁻", "6", "8", "18"]];
  for (const { sections } of [lesson, sheet]) expect(sections.find(({ title }) => title === lewisIonCounts.title)?.table?.rows).toEqual(expected);
});

it("counts actual bond strokes and electron dots for all four states and example roles", () => {
  const comparison = figures[lewisStructureComparisonTitle];
  const expected = [["HCl", 1, 6], ["H₂O", 2, 4], ["NH₃", 3, 2], ["CO₂", 4, 8]] as const;
  expect(comparison.picks?.map(({ label }) => label)).toEqual(expected.map(([label]) => label));
  for (const [index, [label, bonds, dots]] of expected.entries()) {
    const drawn = comparison.draw(0, 0, index);
    expect(drawn.els.filter(({ k }) => k === "seg")).toHaveLength(bonds);
    expect(drawn.els.filter(({ k }) => k === "ball")).toHaveLength(dots);
    expect(drawn.readout?.[0]).toContain(`${label}: ${bonds} bağ çifti ve ${dots / 2} yalnız çift. Toplam ${2 * bonds + dots}`);
  }
  const sheet = studyCheatSheet("detail-152")!;
  expect(sheet.examples.flatMap(({ stepFigures }) => stepFigures ?? []).filter(Boolean)).toEqual(expect.arrayContaining([waterLewisStep, ammoniumLewisStep, carbonDioxideLewisStep]));
  expect(figures[ammoniumLewisStep].draw(0, 0).readout?.[0]).toContain("NH₄⁺: 4 bağ çifti ve 0 yalnız çift");
});
