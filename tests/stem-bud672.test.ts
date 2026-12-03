import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { sectionFigures, sectionImageFigures } from "../src/learning/sectionFigures/registry";
import { axillaryBudTitle, maizeStemCrossTitle, sunflowerStemCrossTitle, twigGrowthTitle } from "../src/learning/stemBudEvidence";

const lesson = "ayt-govde-yapisi";

it("presents real bud and stem images alongside the same teaching diagrams", () => {
  const readers = [studyGuide(lesson), studyCheatSheet("detail-347")];
  for (const [title, filename, licence] of [
    [axillaryBudTitle, "searsia-axillary-bud-cc-by-sa.webp", "CC BY-SA 3.0"],
    [maizeStemCrossTitle, "maize-stem-section-cc0.webp", "CC0 1.0"],
    [sunflowerStemCrossTitle, "sunflower-stem-section-cc0.webp", "CC0 1.0"],
  ]) {
    const image = readFileSync(new URL(`../src/assets/${filename}`, import.meta.url));
    const photo = sectionImageFigures.get(lesson)?.get(title);
    expect(photo?.figure.assetSHA256).toBe(createHash("sha256").update(image).digest("hex"));
    expect(photo?.licence?.label).toBe(licence);
    for (const reader of readers) {
      expect(reader?.sections.find(section => section.title === title)?.figureTitle).toBe(title);
    }
  }
  const twig = sectionFigures[lesson][twigGrowthTitle];
  expect(twig.steps).toEqual(["Tepe ve yaprak koltuğu", "İki pul izi arası", "Düğümde yaprak izi"]);
  expect(twig.draw(0, 1).readout?.[0]).toContain("bir büyüme dönemi");
  expect(twig.draw(0, 2).readout?.[0]).toContain("düğümde küçük bir iz");
  for (const reader of readers) {
    for (const title of [
      twigGrowthTitle,
      "Tipik tek çenekli kesitte demetleri izle",
      "Tipik çift çenekli kesitte halkayı kur",
    ]) {
      expect(reader?.sections.find(section => section.title === title)?.figureTitle).toBe(title);
    }
  }
});
