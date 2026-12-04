import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { chromatinPackagingSteps, chromatinPackagingTitle } from "../src/learning/chromatinPackagingEvidence";
import { inheritanceBands, inheritanceBandsTitle } from "../src/learning/dnaInheritanceBands";
import { studyGuide } from "../src/learning/guides";
import { rnaRolesTitle, trnaStructureTitle } from "../src/learning/rnaStructureEvidence";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

it("exposes the ordered packaging levels and both tRNA forms in the two readers", () => {
  for (const reader of [studyGuide("nukleik-asitler-yapi"), studyCheatSheet("detail-328")]) {
    const section = (title: string) => reader?.sections.find(item => item.title === title);
    expect(section(chromatinPackagingTitle)?.figureTitle).toBe(chromatinPackagingTitle);
    expect(section(trnaStructureTitle)?.figureTitle).toBe(trnaStructureTitle);
    expect(section(rnaRolesTitle)?.table?.rows).toHaveLength(3);
  }
  const figures = sectionFigures["nukleik-asitler-yapi"];
  expect(figures[trnaStructureTitle].steps).toEqual(["Yonca görünümü", "Uzayda katlanma"]);
  expect(figures[chromatinPackagingTitle].steps).toEqual(chromatinPackagingSteps.map(item => item.name));
  expect(figures[chromatinPackagingTitle].draw(0, 3).readout?.[0]).toContain("iki kardeş kromatit taşıyan tek eşlenmiş kromozom");
});

it("keeps the expected density bands and proportions for each inheritance model", () => {
  for (const reader of [studyGuide("dna-eslenmesi"), studyCheatSheet("detail-330")]) {
    expect(reader?.sections.find(item => item.title === inheritanceBandsTitle)?.figureTitle).toBe(inheritanceBandsTitle);
  }
  expect(inheritanceBands(0, 1)).toEqual([{heavyShare: 0, moleculeShare: 0.5}, {heavyShare: 1, moleculeShare: 0.5}]);
  expect(inheritanceBands(1, 1)).toEqual([{heavyShare: 0.5, moleculeShare: 1}]);
  expect(inheritanceBands(1, 2)).toEqual([{heavyShare: 0, moleculeShare: 0.5}, {heavyShare: 0.5, moleculeShare: 0.5}]);
  expect(inheritanceBands(2, 2)).toEqual([{heavyShare: 0.25, moleculeShare: 1}]);
  for (const model of [0, 1, 2]) {
    for (const generation of [0, 1, 2, 3]) {
      expect(inheritanceBands(model, generation).reduce((sum, band) => sum + band.moleculeShare, 0)).toBe(1);
    }
  }
});

it("reaches two separate products at the end of the linear origin model", () => {
  const figure = sectionFigures["dna-eslenmesi"]["Orijin, kabarcık ve çatal: başlangıçla ilerleyen sınırı ayır"];
  expect(figure.draw(0.35, 0).readout?.[0]).toBe("Orijin: 3 · ilerleyen çatal: 6 · kabarcık: 3");
  expect(figure.draw(0.95, 0).readout?.[0]).toBe("Orijin: 3 · ilerleyen çatal: 2 · kabarcık: 1");
  const finished = figure.draw(1, 0);
  expect(finished.readout?.[0]).toBe("Orijin: 3 · ilerleyen çatal: 0 · kabarcık: 0");
  expect(finished.els.filter(element => element.k === "seg")).toHaveLength(4);
});
