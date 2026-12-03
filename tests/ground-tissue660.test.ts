import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { angularCollenchymaPhotoTitle, collenchymaTitle, potatoStarchPhotoTitle } from "../src/learning/groundTissueEvidence";
import { studyGuide } from "../src/learning/guides";
import { groundTissuePhotos } from "../src/learning/sectionFigures/groundTissuePhotos";
import { sectionFigureDefinition, sectionImageFigures } from "../src/learning/sectionFigures/registry";

const guide = "ayt-temel-doku";

it("preserves the checked micrograph bytes, licences and lesson connections", () => {
  for (const [title, file, licence] of [
    [potatoStarchPhotoTitle, "potato-amyloplasts-cc0.webp", "CC0 1.0"],
    [angularCollenchymaPhotoTitle, "mentha-angular-collenchyma-cc-by.webp", "CC BY 4.0"],
  ]) {
    const photo = sectionImageFigures.get(guide)?.get(title);
    const bytes = readFileSync(new URL(`../src/assets/${file}`, import.meta.url));
    expect(photo).toBe(groundTissuePhotos.get(title));
    expect(photo?.figure.assetSHA256).toBe(createHash("sha256").update(bytes).digest("hex"));
    expect(photo?.licence?.label).toBe(licence);
  }
  for (const surface of [studyGuide(guide), studyCheatSheet("detail-343")]) {
    for (const title of [potatoStarchPhotoTitle, angularCollenchymaPhotoTitle, collenchymaTitle]) {
      expect(surface?.sections.find(section => section.title === title)?.figureTitle).toBe(title);
    }
    const table = surface?.sections.find(section => section.title === "Depo parankimasında farklı maddeler")?.table;
    expect(table?.rows).toEqual([["Kaktüs gövdesi", "Su"], ["Zeytin meyvesi", "Yağ"], ["Fasulye tohumu", "Protein"], ["Patates yumrusu", "Nişasta"]]);
  }
  const figure = sectionFigureDefinition(guide, collenchymaTitle);
  expect(figure?.steps).toEqual(["İki doku", "Köşeler", "Paralel yüzler"]);
});
