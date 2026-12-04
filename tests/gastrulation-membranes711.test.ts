import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { embryonicMembranes, embryonicMembranesTitle, gastrulationStages, gastrulationTitle } from "../src/learning/gastrulationAndMembranes";
import { studyGuide } from "../src/learning/guides";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

it("shows the human primitive streak first and then the three layers in anatomical order", () => {
  const figure = sectionFigures["ureme-embriyonik-gelisim"][gastrulationTitle];
  const first = figure.draw(0, 0);
  expect(first.readout).toEqual([gastrulationStages[0].detail]);
  expect(first.els.some(element => element.k === "text" && element.s === "İlkel çizgi")).toBe(true);
  const last = figure.draw(0, 2);
  const labels = last.els.flatMap(element => element.k === "text" && ["Ektoderm", "Mezoderm", "Endoderm"].includes(element.s) ? [element] : []);
  expect(labels.sort((a, b) => b.p[1] - a.p[1]).map(label => label.s)).toEqual(["Ektoderm", "Mezoderm", "Endoderm"]);
});

it("connects four distinct membranes and their shared comparison to both readers", () => {
  const figure = sectionFigures["ureme-embriyonik-gelisim"][embryonicMembranesTitle];
  expect(figure.steps).toEqual(embryonicMembranes.map(stage => stage.name));
  for (const [index, membrane] of embryonicMembranes.entries()) {
    expect(figure.draw(0, index).readout).toEqual([membrane.detail]);
  }
  for (const reader of [studyGuide("ureme-embriyonik-gelisim"), studyCheatSheet("detail-325")]) {
    expect(reader?.sections.find(section => section.title === gastrulationTitle)?.figureTitle).toBe(gastrulationTitle);
    const table = reader?.sections.find(section => section.title === embryonicMembranesTitle)?.table;
    expect(table?.rows.map(row => row[0])).toEqual(["Koryon", "Amniyon", "Yolk kesesi", "Allantoyis"]);
  }
});
