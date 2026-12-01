import { expect, it } from "vitest";
import { fertilization, fertilizationTitle } from "../src/learning/fertilizationTeaching";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

it.each([["X", "XX"], ["Y", "XY"]] as const)("keeps 44 autosomes and 46 total chromosomes with the %s-bearing sperm", (chromosome, sexChromosomes) => {
  expect(fertilization(chromosome)).toEqual({
    eggChromosome: "X", spermChromosome: chromosome, autosomesPerGamete: 22,
    autosomesAfter: 44, totalChromosomes: 46, sexChromosomes,
  });
  const figure = sectionFigures["eseyin-belirlenmesi"][fertilizationTitle];
  const result = figure.draw(0, chromosome === "X" ? 0 : 1);
  expect(result.readout?.join(" ")).toContain(`Zigot ${sexChromosomes} olur.`);
  expect(result.readout?.join(" ")).toContain("toplam 46 kromozom");
  const sheet = studyCheatSheet("detail-29")!;
  expect(sheet.sections.find((section) => section.figureTitle === fertilizationTitle)).toBeDefined();
  expect(sheet.examples[0].stepFigures).toContain(fertilizationTitle);
});
