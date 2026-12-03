import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { diatomicElectronBudget, diatomicStructures, lewisDiatomicTitle, peroxideLewisExample, peroxideLewisStep } from "../src/learning/lewisDiatomic";
import { chemistryFiguresLewis } from "../src/learning/sectionFigures/chemistryFiguresLewis";

it("matches each drawing to its independent budget, bond order and ion charge", () => {
  const comparison = chemistryFiguresLewis["kimyasal-turler-lewis"][lewisDiatomicTitle];
  const expected = [[10, 3, 4, 0], [12, 2, 8, 0], [8, 1, 6, -1], [14, 1, 12, -2]] as const;
  for (const [index, [budget, order, dots, charge]] of expected.entries()) {
    const structure = diatomicStructures[index];
    const model = diatomicElectronBudget(structure);
    const drawing = comparison.draw(0, 0, index);
    expect([model.budget, structure.order, 2 * (model.leftPairs + model.rightPairs), structure.charge]).toEqual([budget, order, dots, charge]);
    expect(drawing.els.filter(({ k }) => k === "seg")).toHaveLength(order);
    expect(drawing.els.filter(({ k }) => k === "ball")).toHaveLength(dots);
    expect(drawing.els.filter(({ k }) => k === "poly")).toHaveLength(charge ? 2 : 0);
    expect(drawing.readout?.[0]).toContain(`${2 * order} ortak + ${dots} yalnız = ${budget}`);
  }
});

it("keeps the peroxide figure with the same last step in both readers", () => {
  const guide = studyGuide("kimyasal-turler-lewis")!;
  const sheet = studyCheatSheet("detail-152")!;
  expect(guide.sections.find(({ title }) => title === lewisDiatomicTitle)?.figureTitle).toBe(lewisDiatomicTitle);
  expect(guide.examples.find(({ title }) => title === peroxideLewisExample.title)?.steps.at(-1)?.figureTitle).toBe(peroxideLewisStep);
  expect(sheet.sections.find(({ title }) => title === lewisDiatomicTitle)?.figureTitle).toBe(lewisDiatomicTitle);
  expect(sheet.examples.find(({ title }) => title === peroxideLewisExample.title)?.stepFigures?.at(-1)).toBe(peroxideLewisStep);
});
