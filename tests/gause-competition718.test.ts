import { expect, it } from "vitest";
import { gauseCompetitionTitle, gauseObservations } from "../src/learning/gauseCompetitionEvidence";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

it("shows the published counts without inferring an unreported zero or a day-one sample", () => {
  const figure = sectionFigures["ekoloji-komunite"][gauseCompetitionTitle];
  expect(gauseObservations).toHaveLength(25);
  expect(figure.draw(1, 0).readout).toEqual(["Gün 1 · Özgün tabloda bu gün için ölçüm verilmemiştir."]);
  expect(figure.draw(8, 1).readout).toEqual(["Gün 8 · P. aurelia: 221 · P. caudatum: 124 birey / 0,5 cm³."]);
  expect(figure.draw(25, 2).readout).toEqual(["Gün 25 · Tek tür: 180 · Karışık: 20 birey / 0,5 cm³."]);
  const lines = figure.draw(25, 2).els.filter(item => item.k === "poly");
  expect(lines).toHaveLength(2);
  expect(lines.map(item => item.ps.at(-1)?.[1])).toEqual([-(315 - 180 * 0.34), -(315 - 20 * 0.34)]);
});

it("keeps the separate and mixed counts in the same order in the two readers", () => {
  for (const reader of [studyGuide("ekoloji-komunite"), studyCheatSheet("detail-326")]) {
    const section = reader?.sections.find(item => item.title === gauseCompetitionTitle);
    expect(section?.table?.rows.at(-1)).toEqual(["25", "510", "180", "350", "20"]);
  }
});
