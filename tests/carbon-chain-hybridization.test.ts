import { expect, it } from "vitest";
import { carbonChainCounts, carbonChainHybridizationFigure } from "../src/learning/carbonChainHybridization";

it("counts each neighbor once for hybridization and bond order separately for pi", () => {
  const { atoms, sigma, pi } = carbonChainCounts([2, 1, 1, 3]);
  expect(atoms.map(({ hybrid }) => hybrid)).toEqual(["sp²", "sp²", "sp³", "sp", "sp"]);
  expect(atoms.map(({ hydrogen }) => hydrogen)).toEqual([2, 1, 2, 0, 1]);
  expect([sigma, pi]).toEqual([10, 3]);
  expect(carbonChainCounts([])).toEqual({ atoms: [{ hydrogen: 4, regions: 4, hybrid: "sp³" }], sigma: 4, pi: 0 });
  expect(() => carbonChainCounts([3, 3])).toThrow(RangeError);
  const total = carbonChainHybridizationFigure.draw(0, 5);
  expect(total.els.filter(({ k }) => k === "seg")).toHaveLength(7);
  expect(total.readout).toContain("Toplam 10 σ ve 3 π bağı.");
});
