import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { glandularHairTitle, hairTableTitle, rootHairTitle, stemHairTitle, stomataPhotoTitle } from "../src/learning/leafSurfaceObservations";
import { sectionImageFigures } from "../src/learning/sectionFigures/registry";

it("keeps each photographed surface structure and its credit in the lesson and sheet", () => {
  const lesson = "bitki-ortu-doku";
  const sources = [
    [stomataPhotoTitle, "tradescantia-stomata-cc-by.webp", "Trương Minh Khải"],
    [stemHairTitle, "impatiens-stem-hair-cc-by.webp", "Alexander Abair"],
    [glandularHairTitle, "capsicum-glandular-hairs-cc-by.webp", "Richard Blood"],
    [rootHairTitle, "arabidopsis-root-hairs-cc-by.webp", "Megan Gerber"],
  ];
  for (const [title, file, author] of sources) {
    const photo = sectionImageFigures.get(lesson)?.get(title);
    const bytes = readFileSync(new URL(`../src/assets/${file}`, import.meta.url));
    expect(photo?.figure.assetSHA256).toBe(createHash("sha256").update(bytes).digest("hex"));
    expect(photo?.credit).toContain(author);
    expect(photo?.licence?.label).toBe("CC BY 4.0");
    for (const reader of [studyGuide(lesson), studyCheatSheet("detail-345")]) {
      expect(reader?.sections.find(section => section.title === title)?.figureTitle).toBe(title);
    }
  }
  const guide = studyGuide(lesson);
  const sheet = studyCheatSheet("detail-345");
  const guideTable = guide?.sections.find(section => section.title === hairTableTitle)?.table;
  expect(guideTable?.rows.map(row => row[0])).toEqual(["Örtü tüyü", "Salgı tüyü", "Emici tüy", "Tutunma tüyü", "Savunma tüyü"]);
  expect(sheet?.sections.find(section => section.title === hairTableTitle)?.table).toEqual(guideTable);
});
