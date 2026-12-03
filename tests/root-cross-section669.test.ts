import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { buttercupRootCrossTitle, maizeRootCrossTitle } from "../src/learning/rootCrossSectionEvidence";
import { sectionFigures, sectionImageFigures } from "../src/learning/sectionFigures/registry";

const lesson = "bitki-kok-anatomisi";

it("preserves both licensed specimen images and the labeled comparison in both readings", () => {
  for (const [title, filename, magnification] of [
    [maizeRootCrossTitle, "maize-root-cross-section-cc0.webp", "100×"],
    [buttercupRootCrossTitle, "buttercup-root-cross-section-cc0.webp", "40×"],
  ]) {
    const image = readFileSync(new URL(`../src/assets/${filename}`, import.meta.url));
    const photo = sectionImageFigures.get(lesson)?.get(title);
    expect(photo?.figure.assetSHA256).toBe(createHash("sha256").update(image).digest("hex"));
    expect(photo?.credit).toContain(magnification);
    expect(photo?.licence?.label).toBe("CC0 1.0");
  }
  const diagrams = ["Dıştan içe katmanları sırala", "Tek ve çift çenekli tipik kök kesitlerini karşılaştır"];
  for (const title of diagrams) expect(sectionFigures[lesson][title]).toBeDefined();
  for (const reader of [studyGuide(lesson), studyCheatSheet("detail-346")]) {
    for (const title of [...diagrams, maizeRootCrossTitle, buttercupRootCrossTitle]) {
      expect(reader?.sections.find(section => section.title === title)?.figureTitle).toBe(title);
    }
  }
});
