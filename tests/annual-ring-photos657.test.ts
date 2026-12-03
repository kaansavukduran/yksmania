import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { annualRingPhotos } from "../src/learning/sectionFigures/annualRingPhotos";
import { sectionFigureDefinition, sectionImageFigures } from "../src/learning/sectionFigures/registry";
import { annualRingTitle, annualRingsPhotoTitle, earlywoodPhotoTitle } from "../src/learning/woodGrowthEvidence";

const guideId = "ayt-meristem-doku";
const surfaces = [studyGuide(guideId), studyCheatSheet("detail-342")];

it.each([
  [earlywoodPhotoTitle, "wood-earlywood-latewood-pd.webp", "Kamu malı"],
  [annualRingsPhotoTitle, "wood-tree-rings-cc-by-sa.webp", "CC BY-SA 2.5"],
])("binds the verified licensed photo in both readings: %s", (title, asset, licence) => {
  const photo = annualRingPhotos.get(title);
  const bytes = readFileSync(new URL(`../src/assets/${asset}`, import.meta.url));
  expect(photo?.figure.assetSHA256).toBe(createHash("sha256").update(bytes).digest("hex"));
  expect(photo?.licence.label).toBe(licence);
  expect(sectionImageFigures.get(guideId)?.get(title)).toBe(photo);
  for (const surface of surfaces) {
    expect(surface?.sections.find((section) => section.title === title)?.figureTitle).toBe(title);
  }
});

it("reuses the stem lesson's actual ring model in the meristem readings", () => {
  const figure = sectionFigureDefinition(guideId, annualRingTitle);
  expect(figure).toBeDefined();
  expect(figure).toBe(sectionFigureDefinition("ayt-govde-yapisi", "Bir büyüme halkasının nedenini açıkla"));
  for (const surface of surfaces) {
    expect(surface?.sections.find((section) => section.title === annualRingTitle)?.figureTitle).toBe(annualRingTitle);
  }
});
