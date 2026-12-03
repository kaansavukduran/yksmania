import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { lowerEpidermisTitle, upperEpidermisTitle } from "../src/learning/leafEpidermisEvidence";
import { sectionFigureDefinition, sectionImageFigures } from "../src/learning/sectionFigures/registry";

it("preserves the two photographic observations and the stoma drawing in both readings", () => {
  const lesson = "bitki-ortu-doku";
  for (const [title, file] of [
    [upperEpidermisTitle, "leaf-upper-epidermis-cc0.webp"],
    [lowerEpidermisTitle, "leaf-lower-epidermis-cc0.webp"],
  ]) {
    const photo = sectionImageFigures.get(lesson)?.get(title);
    const image = readFileSync(new URL(`../src/assets/${file}`, import.meta.url));
    expect(photo?.figure.assetSHA256).toBe(createHash("sha256").update(image).digest("hex"));
    expect(photo?.licence?.label).toBe("CC0 1.0");
    for (const course of [studyGuide(lesson), studyCheatSheet("detail-345")]) {
      expect(course?.sections.find(section => section.title === title)?.figureTitle).toBe(title);
    }
  }
  const model = sectionFigureDefinition(lesson, "Stoma: iki hücre ve aralarındaki açıklık");
  expect(model?.draw(model.param?.init ?? 0, 0).els.length).toBeGreaterThan(2);
  expect(studyCheatSheet("detail-345")?.sections.find(section => section.title === "Stoma: iki hücre ve aralarındaki açıklık")?.figureTitle)
    .toBe("Stoma: iki hücre ve aralarındaki açıklık");
});
