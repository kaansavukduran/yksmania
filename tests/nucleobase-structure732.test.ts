import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { nucleobases } from "../src/learning/nucleobaseStructures";
import { nucleobaseStructureTitle } from "../src/learning/nucleobaseStructureTeaching";
import { antiparallelTitle, doubleHelixTitle, nucleotideBuildTitle } from "../src/learning/nucleotideEvidence";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

it("holds exact PubChem structure identities, formula counts and ring counts", () => {
  expect(nucleobases.map(base => base.cid)).toEqual([190, 764, 597, 1135, 1174]);
  expect(nucleobases.map(base => base.rings)).toEqual([2, 2, 1, 1, 1]);
  const formulas = [[5, 5, 5, 0], [5, 5, 5, 1], [4, 5, 3, 1], [5, 6, 2, 2], [4, 4, 2, 2]];
  const figure = sectionFigures["nukleik-asitler-yapi"][nucleobaseStructureTitle];
  for (const [index, base] of nucleobases.entries()) {
    const counts = ["C", "H", "N", "O"].map(symbol => base.atoms.filter(([atom]) => atom === symbol).length);
    expect(counts).toEqual(formulas[index]);
    expect(base.bonds.length - base.atoms.length + 1).toBe(base.rings);
    expect(base.bonds.every(([left, right, order]) => base.atoms[left] && base.atoms[right] && [1, 2].includes(order))).toBe(true);
    const frame = figure.draw(0, index);
    expect(frame.els.filter(el => el.k === "seg")).toHaveLength(base.bonds.reduce((sum, bond) => sum + bond[2], 0));
  }
});

it("shows the four shapes and four monophosphate rows in the two actual readers", () => {
  for (const reader of [studyGuide("nukleik-asitler-yapi"), studyCheatSheet("detail-328")]) {
    for (const title of [nucleobaseStructureTitle, nucleotideBuildTitle, antiparallelTitle, doubleHelixTitle]) {
      expect(reader?.sections.find(section => section.title === title)?.figureTitle).toBe(title);
    }
    expect(reader?.sections.find(section => section.title === nucleotideBuildTitle)?.table?.rows).toHaveLength(4);
  }
});

it("counts the hydrogen bonds in the six displayed base pairs", () => {
  const figure = sectionFigures["nukleik-asitler-yapi"][doubleHelixTitle];
  const frame = figure.draw(0, 2);
  const bonds = frame.els.filter(element => element.k === "seg" && element.tone === "warn");
  expect(bonds).toHaveLength(15);
  expect(frame.readout).toEqual(["Bu parçada 3 A–T, 3 G–C çifti. Hidrojen bağı sayısı 2 × 3 + 3 × 3 = 15."]);
});
