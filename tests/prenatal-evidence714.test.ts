import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { prenatalDevelopmentTitle, prenatalEvidenceStages, prenatalEvidenceTitle } from "../src/learning/prenatalEvidence";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

it("keeps the information from screening, imaging and diagnostic samples distinct", () => {
  const figure = sectionFigures["ureme-embriyonik-gelisim"][prenatalEvidenceTitle];
  expect(figure.steps).toEqual(["Anne sağlığı", "Ultrason", "Tarama", "Tanı örneği"]);
  for (const [step, state] of prenatalEvidenceStages.entries()) {
    const frame = figure.draw(0, step);
    const labels = frame.els.flatMap(item => item.k === "text" ? [item.s] : []);
    expect(labels).toEqual(expect.arrayContaining([...state.source.split("\n"), ...state.finding.split("\n")]));
    expect(frame.readout).toEqual([state.detail]);
  }
  expect(prenatalEvidenceStages[2].finding).toBe("Bir olasılık");
});

it("presents the same prenatal evidence and development tables in both readers", () => {
  for (const reader of [studyGuide("ureme-embriyonik-gelisim"), studyCheatSheet("detail-325")]) {
    const screen = reader?.sections.find(section => section.title === prenatalEvidenceTitle);
    expect(screen?.table?.rows).toHaveLength(4);
    const development = reader?.sections.find(section => section.title === prenatalDevelopmentTitle);
    expect(development?.table?.rows).toHaveLength(7);
    expect(development?.table?.rows[5][1]).toContain("Tıbben gerekli incelemeler");
  }
});
