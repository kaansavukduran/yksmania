import { expect, it } from "vitest";
import { diatomicElectronBudget, diatomicStructures } from "../src/learning/lewisDiatomic";
import { mebiCovalentStructures } from "../src/learning/mebiCovalentPairs";
import { mebiCovalentPairsFigure } from "../src/learning/sectionFigures/chemistryFiguresLewis";

it("counts source bond lines and electron dots for all four neutral structures", () => {
  const expected = [[8, 2, 0, 3], [14, 2, 3, 3], [12, 4, 2, 2], [10, 6, 1, 1]];
  expect(mebiCovalentPairsFigure.draw(0, 0).els.filter(({ k }) => k === "ball")).toHaveLength(8);
  mebiCovalentStructures.forEach((structure, index) => {
    const { budget, shared, leftPairs, rightPairs } = diatomicElectronBudget(structure);
    expect([budget, shared, leftPairs, rightPairs]).toEqual(expected[index]);
    expect(shared + 2 * (leftPairs + rightPairs)).toBe(budget);
    const frame = mebiCovalentPairsFigure.draw(0, index + 1);
    expect(frame.els.filter(({ k }) => k === "seg")).toHaveLength(structure.order);
    expect(frame.els.filter(({ k }) => k === "ball")).toHaveLength(budget - shared);
  });
  expect(diatomicStructures.map(({ label }) => label)).toEqual(["N₂", "O₂", "OH⁻", "O₂²⁻"]);
});
