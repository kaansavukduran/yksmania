import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { sieveDevelopmentTitle } from "../src/learning/phloemEvidence";
import { sectionFigureDefinition } from "../src/learning/sectionFigures/registry";

const id = "ayt-iletim-doku";

it("uses the shared growth diagram and semantic comparison in both readings", () => {
  for (const surface of [studyGuide(id), studyCheatSheet("detail-344")]) {
    expect(surface?.sections.find(section => section.title === sieveDevelopmentTitle)?.figureTitle).toBe(sieveDevelopmentTitle);
    const table = surface?.sections.find(section => section.title === "İletim sistemini oluşturan hücreleri karşılaştır")?.table;
    expect(table?.layout).toBe("table");
    expect(table?.rows.find(row => row[0] === "Enerji")?.[2]).toMatch(/Boru boyunca basınç akışı/);
    expect(table?.rows.find(row => row[0] === "Taşıma yönü")?.[2]).toMatch(/Ayrı yollar/);
  }
});

it("opens the axial path and shows the lateral companion links at separate stages", () => {
  const figure = sectionFigureDefinition(id, sieveDevelopmentTitle)!;
  expect(figure.steps).toEqual(["Canlı öncüller", "Kalburlu plaka", "Arkadaş hücresi"]);
  expect(figure.draw(0, 0).els.some(element => element.k === "vec")).toBe(false);
  expect(figure.draw(0, 1).els.filter(element => element.k === "vec")).toHaveLength(1);
  expect(figure.draw(0, 1).els.filter(element => element.k === "seg" && element.tone === "warn" && element.bold)).toHaveLength(0);
  expect(figure.draw(0, 2).els.filter(element => element.k === "seg" && element.tone === "warn" && element.bold)).toHaveLength(6);
});
