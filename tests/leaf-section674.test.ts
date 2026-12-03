import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { leafHabitatTableTitle, leafSectionDepthTitle, lilacSectionTitle, lilacVascularTitle } from "../src/learning/leafSectionEvidence";
import { sectionFigures, sectionImageFigures } from "../src/learning/sectionFigures/registry";

const lesson = "ayt-yaprak-yapisi";

it("keeps the oriented photographs and the eleven conditional comparisons in both readers", () => {
  const readers = [studyGuide(lesson), studyCheatSheet("detail-348")];
  for (const [title, filename] of [
    [lilacSectionTitle, "lilac-leaf-cross-section-cc0.webp"],
    [lilacVascularTitle, "lilac-leaf-vascular-bundle-cc0.webp"],
  ]) {
    const photo = sectionImageFigures.get(lesson)?.get(title);
    const bytes = readFileSync(new URL(`../src/assets/${filename}`, import.meta.url));
    expect(photo?.figure.assetSHA256).toBe(createHash("sha256").update(bytes).digest("hex"));
    expect(photo?.licence?.label).toBe("CC0 1.0");
    for (const reader of readers) {
      expect(reader?.sections.find(section => section.title === title)?.figureTitle).toBe(title);
    }
  }
  for (const reader of readers) {
    const table = reader?.sections.find(section => section.title === leafHabitatTableTitle)?.table;
    expect(table?.rows).toHaveLength(11);
    expect(table?.rows.find(row => row[0] === "Stoma açıklığı")?.[2]).toContain("CAM");
    expect(reader?.sections.find(section => section.title === leafSectionDepthTitle)?.figureTitle).toBe(leafSectionDepthTitle);
  }
  const diagram = sectionFigures[lesson][leafSectionDepthTitle];
  expect(diagram.steps).toHaveLength(4);
  expect(diagram.draw(0, 2).readout?.[0]).toContain("floem alt yüze");
  expect(diagram.draw(0, 3).readout?.[0]).toContain("hava boşluklarına açılır");
});
