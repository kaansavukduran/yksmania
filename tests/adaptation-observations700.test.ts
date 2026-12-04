import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { adaptationEvidenceTitle, aloeWaterStorageTitle, chameleonResponseTitle, waterLilyLeafTitle } from "../src/learning/adaptationObservations";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { sectionImageFigures } from "../src/learning/sectionFigures/registry";

it("keeps the observed response distinct from inherited adaptation in both readers", () => {
  const id = "canlilar-ve-cevre";
  const photos = [
    [chameleonResponseTitle, "adaptation-chameleon-response-cc-by.webp", "CC BY 4.0"],
    [waterLilyLeafTitle, "adaptation-water-lily-leaves-cc-by-sa.webp", "CC BY-SA 4.0"],
    [aloeWaterStorageTitle, "adaptation-aloe-leaves-cc-by-sa.webp", "CC BY-SA 3.0"],
  ];
  for (const [title, file, licence] of photos) {
    const photo = sectionImageFigures.get(id)?.get(title);
    const bytes = readFileSync(new URL(`../src/assets/${file}`, import.meta.url));
    expect(photo?.figure.assetSHA256).toBe(createHash("sha256").update(bytes).digest("hex"));
    expect(photo?.licence?.label).toBe(licence);
  }
  for (const reader of [studyGuide(id), studyCheatSheet("detail-357")]) {
    for (const [title] of photos) {
      expect(reader?.sections.filter(section => section.title === title).map(section => section.figureTitle)).toEqual([title]);
    }
    const table = reader?.sections.find(section => section.title === adaptationEvidenceTitle)?.table;
    expect(table?.rows.map(row => row[0])).toEqual(["Panter bukalemunu", "Nilüfer", "Aloe"]);
    expect(table?.rows[0][1]).toContain("geri dönebilen");
    expect(table?.rows[2][2]).toContain("su miktarını");
  }
});
