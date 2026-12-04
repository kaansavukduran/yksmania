import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { sectionImageFigures } from "../src/learning/sectionFigures/registry";
import { appleMutationTitle, ladybirdVariationTitle, pepperVariationTitle, snailVariationTitle, tortoiseVariationTitle } from "../src/learning/variationObservations";

it("links five distinct observations to both readers and records their sources", () => {
  const id = "canlilar-ve-cevre";
  const images = [
    [ladybirdVariationTitle, "variation-ladybird-pair-cc-by-sa.webp", "CC BY-SA 3.0"],
    [pepperVariationTitle, "variation-pepper-colors-cc0.webp", "CC0 1.0"],
    [snailVariationTitle, "variation-snail-shells-cc-by-sa.webp", "CC BY-SA 3.0"],
    [appleMutationTitle, "variation-fuji-sport-cc-by.webp", "CC BY 4.0"],
    [tortoiseVariationTitle, "variation-janus-cc-by-sa.webp", "CC BY-SA 4.0"],
  ];
  for (const [title, file, licence] of images) {
    const photo = sectionImageFigures.get(id)?.get(title);
    const data = readFileSync(new URL(`../src/assets/${file}`, import.meta.url));
    expect(photo?.figure.assetSHA256).toBe(createHash("sha256").update(data).digest("hex"));
    expect(photo?.licence?.label).toBe(licence);
  }
  for (const reader of [studyGuide(id), studyCheatSheet("detail-357")]) {
    for (const [title] of images) {
      expect(reader?.sections.filter(section => section.title === title).map(section => section.figureTitle)).toEqual([title]);
    }
    const evidence = reader?.sections.find(section => section.title === tortoiseVariationTitle)?.table;
    expect(evidence?.rows.map(row => row[0])).toEqual(["Uğur böceği", "Biber", "Salyangoz", "Fuji elması", "Janus"]);
    expect(evidence?.rows[4][2]).toContain("genetik kanıtı ayrı");
  }
});
