import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { sectionFigures, sectionImageFigures } from "../src/learning/sectionFigures/registry";
import { guardCellDetailTitle, poreMicrographTitle } from "../src/learning/stomaFormEvidence";

it("connects the licensed micrograph and the same three anatomy states in both readers", () => {
  const id = "stoma-nodul-mikoriza";
  expect(sectionFigures[id][guardCellDetailTitle].steps).toEqual(["Gözenek ve hücreler", "İç ve dış çeper", "Hücre içi yapılar"]);
  const micrograph = sectionImageFigures.get(id)?.get(poreMicrographTitle);
  const file = readFileSync(new URL("../src/assets/open-closed-stomata-cc-by.webp", import.meta.url));
  expect(micrograph?.figure.assetSHA256).toBe(createHash("sha256").update(file).digest("hex"));
  expect(micrograph?.licence?.label).toBe("CC BY 2.0");
  expect(micrograph?.figure.alt).toContain("3 mikrometreyi");
  for (const reader of [studyGuide(id), studyCheatSheet("detail-350")]) {
    for (const title of [poreMicrographTitle, guardCellDetailTitle]) {
      expect(reader?.sections.find(section => section.title === title)?.figureTitle).toBe(title);
    }
  }
});
