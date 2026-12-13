import { expect, it } from "vitest";
import { foldedStripSupplement, layers, readStrip, ribbon, scaleStep } from "../src/learning/foldedStrip";

it("halves the packet width for each fold and opens into 2, 4 or 8 equal parts", () => {
  expect([0, 1, 2, 3].map(layers)).toEqual([1, 2, 4, 8]);
  for (const folds of [-1, 0.5, 4]) expect(() => layers(folds)).toThrow();
  expect(() => readStrip(0, 1, 125)).toThrow();
  expect(() => readStrip(2, 5, 125)).toThrow();
  expect(() => readStrip(3, 1, 126)).toThrow();
});

it("allows one exact decimal match for every selectable painted length", () => {
  for (let folds = 1; folds <= 3; folds++) {
    for (let painted = 1; painted <= 2 ** folds; painted++) {
      const matches = [];
      for (let marker = 0; marker <= 1000; marker += scaleStep) {
        const view = readStrip(folds, painted, marker);
        expect(view.comparison).toBe(Math.sign(marker * 2 ** folds - 1000 * painted));
        if (view.comparison === 0) matches.push(marker);
        else expect(view.note).not.toContain(view.equality);
      }
      expect(matches).toEqual([painted * 1000 / 2 ** folds]);
    }
  }
});

it("ties the same rational number to its decimal position after folding", () => {
  expect(readStrip(1, 1, 500).equality).toBe("1/2 = 0,5");
  expect(readStrip(2, 2, 500).equality).toBe("2/4 = 1/2 = 0,5");
  expect(readStrip(3, 4, 500).equality).toBe("4/8 = 1/2 = 0,5");
  expect(readStrip(3, 7, 875).equality).toBe("7/8 = 0,875");
  expect(readStrip(3, 8, 1000).equality).toBe("8/8 = 1");
  expect(readStrip(3, 1, 100).note).toContain("solunda");
  expect(readStrip(3, 1, 150).note).toContain("geçti");
});

it("asks for the remainder on a new ribbon without disclosing its solution", () => {
  const remainder = (1000 - 375) * 8 / 1000;
  expect(ribbon.options[ribbon.correct].label).toBe(remainder + " parça");
  expect(ribbon.options[ribbon.correct].why).toContain("0,625");
  expect(JSON.stringify(foldedStripSupplement)).not.toContain("0,625");
});
