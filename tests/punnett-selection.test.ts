import { expect, it } from "vitest";
import { academyCrossFigure } from "../src/learning/sectionFigures/mendelCrossFigure";
import { biologyFigures059TytGenetics } from "../src/learning/sectionFigures/biologyFigures059TytGenetics";

const figure = biologyFigures059TytGenetics["mendel-genetigi"]["Punnett karesini ebeveynlerden kur"];

it("combines one allele from each parent and shows all four equally weighted cells", () => {
  const crosses = [
    ["Aa × aa", ["Aa", "Aa", "aa", "aa"], "1/2", "1/2"],
    ["Aa × Aa", ["AA", "Aa", "Aa", "aa"], "3/4", "1/4"],
    ["AA × aa", ["Aa", "Aa", "Aa", "Aa"], "1", "0"],
    ["AA × Aa", ["AA", "Aa", "AA", "Aa"], "1", "0"],
    ["AA × AA", ["AA", "AA", "AA", "AA"], "1", "0"],
    ["aa × aa", ["aa", "aa", "aa", "aa"], "0", "1"],
  ] as const;
  expect(figure.steps).toEqual(crosses.map(([label]) => label));
  for (const [step, [label, genotypes, dominant, recessive]] of crosses.entries()) {
    genotypes.forEach((genotype, index) => {
      const frame = figure.draw(index + 1, step);
      expect(frame.readout?.[0]).toContain(label);
      expect(frame.readout?.[1]).toMatch(new RegExp(`→ ${genotype}\\.$`));
      expect(frame.readout?.[3]).toBe(`Tam baskınlıkta baskın görünüş ${dominant}, çekinik görünüş ${recessive}.`);
      expect(frame.els.filter((element) => element.k === "poly" && element.bold)).toHaveLength(1);
    });
  }
});

it("keeps the independent story challenge out of the exploration examples", () => {
  expect(academyCrossFigure.steps).toEqual(["Aa × aa", "AA × aa", "AA × Aa", "AA × AA", "aa × aa"]);
  expect(academyCrossFigure.steps?.some((_, index) =>
    academyCrossFigure.draw(1, index).readout?.[3].includes("çekinik görünüş 1/4"))).toBe(false);
});
