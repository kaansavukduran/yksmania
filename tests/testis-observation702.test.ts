import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { sectionImageFigures } from "../src/learning/sectionFigures/registry";
import { reproductiveGlandTableTitle, testisTissueTitle } from "../src/learning/testisObservation";

it("pairs the licensed micrograph with the tubule model and gland table", () => {
  const id = "erkek-ureme-organlari";
  const photo = sectionImageFigures.get(id)?.get(testisTissueTitle);
  const bytes = readFileSync(new URL("../src/assets/reproduction-adult-testis-cc-by-sa.webp", import.meta.url));
  expect(photo?.figure.assetSHA256).toBe(createHash("sha256").update(bytes).digest("hex"));
  expect(photo?.licence?.label).toBe("CC BY-SA 3.0");
  for (const reader of [studyGuide(id), studyCheatSheet("detail-321")]) {
    expect(reader?.sections.filter(section => section.title === testisTissueTitle).map(section => section.figureTitle)).toEqual([testisTissueTitle]);
    for (const title of ["Seminifer tüpçükte hücrelerin düzeni", "Mayoz I ve II sonunda dört hücre", "Taşıma yolunu birleşme noktasından izle"]) {
      expect(reader?.sections.filter(section => section.title === title).map(section => section.figureTitle)).toEqual([title]);
    }
    const table = reader?.sections.find(section => section.title === reproductiveGlandTableTitle)?.table;
    expect(table?.rows.map(row => row[0])).toEqual(["Seminal kese", "Prostat", "Bulboüretral bez"]);
    expect(table?.rows[0][1]).toContain("vas deferens");
  }
});
