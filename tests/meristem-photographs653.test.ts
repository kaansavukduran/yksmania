import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { meristemRootPhotoTitle, meristemShootPhotoTitle } from "../src/learning/meristemMicroscopeEvidence";
import { meristemMicroscopePhotos } from "../src/learning/sectionFigures/meristemMicroscopePhotos";
import { studyGuide } from "../src/learning/guides";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";

it("pins the two licensed observation images and opens them in both readings", () => {
  for (const [title, name, licence] of [
    [meristemRootPhotoTitle, "meristem-allium-root-cc0.webp", "CC0 1.0"],
    [meristemShootPhotoTitle, "meristem-coleus-shoot-cc-by-sa.webp", "CC BY-SA 4.0"],
  ]) {
    const source = meristemMicroscopePhotos.get(title);
    const bytes = readFileSync(new URL(`../src/assets/${name}`, import.meta.url));
    expect(source?.figure.assetSHA256).toBe(createHash("sha256").update(bytes).digest("hex"));
    expect(source?.licence.label).toBe(licence);
    for (const content of [studyGuide("ayt-meristem-doku"), studyCheatSheet("detail-342")]) {
      expect(content?.sections.find((section) => section.title === title)?.figureTitle).toBe(title);
    }
  }
});
