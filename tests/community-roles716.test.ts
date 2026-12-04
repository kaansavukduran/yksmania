import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { communityRolesStages, communityRolesTitle } from "../src/learning/communityRolesEvidence";
import { studyGuide } from "../src/learning/guides";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

it("links the evidence that distinguishes habitat use, dominance, a keystone role and invasion", () => {
  const figure = sectionFigures["ekoloji-komunite"][communityRolesTitle];
  expect(figure.steps).toEqual(["Niş", "Baskın tür", "Kilit taşı tür", "İstilacı tür"]);
  for (const [index, stage] of communityRolesStages.entries()) {
    const frame = figure.draw(0, index);
    const labels = frame.els.flatMap(item => item.k === "text" ? [item.s] : []);
    expect(labels).toEqual(expect.arrayContaining([stage.evidence, ...stage.branches]));
    expect(frame.els.filter(item => item.k === "vec")).toHaveLength(2);
    expect(frame.readout).toEqual([stage.readout]);
  }
});

it("connects the observed field examples and their limits to both reference readers", () => {
  for (const reader of [studyGuide("ekoloji-komunite"), studyCheatSheet("detail-326")]) {
    const section = reader?.sections.find(section => section.title === communityRolesTitle);
    expect(section?.table?.rows.map(row => row[0])).toEqual(communityRolesStages.map(stage => stage.title));
    expect(section?.table?.rows[2][2]).toContain("hem besin hem barınak");
    expect(section?.table?.rows[3][2]).toContain("Caulerpa taxifolia");
  }
});
