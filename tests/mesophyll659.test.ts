import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { mesophyllSectionTitle } from "../src/learning/leafMesophyllEvidence";
import { leafMesophyllEvidenceFigure } from "../src/learning/sectionFigures/leafMesophyllEvidenceFigure";
import { sectionFigureDefinition } from "../src/learning/sectionFigures/registry";

const guideId = "ayt-temel-doku";

it("binds the same source-aligned leaf section to both readings", () => {
  for (const surface of [studyGuide(guideId), studyCheatSheet("detail-343")]) {
    expect(surface?.sections.find(section => section.title === mesophyllSectionTitle)?.figureTitle).toBe(mesophyllSectionTitle);
  }
  expect(sectionFigureDefinition(guideId, mesophyllSectionTitle)).toBe(leafMesophyllEvidenceFigure);
});

it("preserves leaf anatomy while adding chloroplasts and air arrows in separate steps", () => {
  const boundary = leafMesophyllEvidenceFigure.draw(0, 0);
  const cells = leafMesophyllEvidenceFigure.draw(0, 1);
  const air = leafMesophyllEvidenceFigure.draw(0, 2);
  for (const { els } of [boundary, cells, air]) {
    const labels = els.flatMap(element => element.k === "text" ? [element.s] : []);
    expect(labels).toEqual(expect.arrayContaining(["Üst epidermis", "Palizat", "Sünger doku", "Alt epidermis", "Stoma"]));
  }
  expect(cells.els.filter(element => element.k === "circle").length).toBeGreaterThan(boundary.els.filter(element => element.k === "circle").length);
  expect(boundary.els.some(element => element.k === "vec")).toBe(false);
  expect(air.els.filter(element => element.k === "vec")).toHaveLength(3);
});
