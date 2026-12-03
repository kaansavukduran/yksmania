import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { grapeTendrilTitle, mirabilisEarlyTitle, mirabilisLateTitle, oakWoundTitle, rootStimuliTitle } from "../src/learning/plantMovementObservations";
import { sectionFigures, sectionImageFigures } from "../src/learning/sectionFigures/registry";

it("links real movement observations and directional model outcomes to the lesson and sheet", () => {
  const id = "bitkilerde-hareket";
  const photos = sectionImageFigures.get(id);
  for (const [title, filename] of [
    [oakWoundTitle, "oak-wound-callus-cc-by-sa.webp"],
    [grapeTendrilTitle, "grape-tendril-wire-cc-by-sa.webp"],
    [mirabilisEarlyTitle, "mirabilis-opening-start-cc-by-sa.webp"],
    [mirabilisLateTitle, "mirabilis-opening-later-cc-by-sa.webp"],
  ]) {
    const file = readFileSync(new URL(`../src/assets/${filename}`, import.meta.url));
    expect(photos?.get(title)?.figure.assetSHA256).toBe(createHash("sha256").update(file).digest("hex"));
    expect(photos?.get(title)?.licence?.label).toBe("CC BY-SA 4.0");
  }
  expect(photos?.get(mirabilisEarlyTitle)?.url).toBe(photos?.get(mirabilisLateTitle)?.url);
  expect(photos?.get(mirabilisEarlyTitle)?.figure.assetSHA256).not.toBe(photos?.get(mirabilisLateTitle)?.figure.assetSHA256);

  for (const reader of [studyGuide(id), studyCheatSheet("detail-352")]) {
    const sections = reader?.sections ?? [];
    for (const title of [oakWoundTitle, grapeTendrilTitle, mirabilisEarlyTitle, mirabilisLateTitle, rootStimuliTitle]) {
      expect(sections.find(section => section.title === title)?.figureTitle).toBe(title);
    }
    expect(sections.find(section => section.title === rootStimuliTitle)?.table?.rows.map(row => row[2]))
      .toEqual(["Pozitif hidrotropizma", "Pozitif kemotropizma", "Negatif kemotropizma"]);
  }
  expect(sectionFigures[id][rootStimuliTitle].draw(0, 2).readout?.[0]).toContain("su potansiyeli");
});
