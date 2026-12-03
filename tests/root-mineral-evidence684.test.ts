import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { cloverNodulesTitle, macronutrientFormsTitle, micronutrientFormsTitle, spruceMycorrhizaTitle } from "../src/learning/rootMineralEvidence";
import { sectionImageFigures } from "../src/learning/sectionFigures/registry";

it("provides all seventeen elements with exact grouping and corrected boron form in both readers", () => {
  for (const reader of [studyGuide("bitki-madde-tasinmasi"), studyCheatSheet("detail-349")]) {
    const table = (title: string) => reader?.sections.find(section => section.title === title)?.table;
    const macro = table(macronutrientFormsTitle);
    const micro = table(micronutrientFormsTitle);
    expect(macro?.rowHeaders).toBe(true);
    expect(micro?.rowHeaders).toBe(true);
    expect(macro?.rows.map(row => row[0])).toEqual(["Karbon (C)", "Hidrojen (H)", "Oksijen (O)", "Azot (N)", "Fosfor (P)", "Kükürt (S)", "Kalsiyum (Ca)", "Potasyum (K)", "Magnezyum (Mg)"]);
    expect(micro?.rows.map(row => row[0])).toEqual(["Demir (Fe)", "Klor (Cl)", "Manganez (Mn)", "Bor (B)", "Bakır (Cu)", "Çinko (Zn)", "Nikel (Ni)", "Molibden (Mo)"]);
    expect(micro?.rows[3][1]).toContain("B(OH)₃");
  }
});

it("matches the licensed photo bytes and renders the photo sections in both study surfaces", () => {
  const id = "stoma-nodul-mikoriza";
  for (const [title, name, licence] of [
    [spruceMycorrhizaTitle, "spruce-mycorrhiza", "CC BY-SA 3.0"],
    [cloverNodulesTitle, "clover-nodules", "CC BY-SA 4.0"],
  ]) {
    const entry = sectionImageFigures.get(id)?.get(title);
    const file = readFileSync(new URL(`../src/assets/${name}-cc-by-sa.webp`, import.meta.url));
    expect(entry?.figure.assetSHA256).toBe(createHash("sha256").update(file).digest("hex"));
    expect(entry?.licence?.label).toBe(licence);
    for (const reader of [studyGuide(id), studyCheatSheet("detail-350")]) {
      expect(reader?.sections.find(section => section.title === title)?.figureTitle).toBe(title);
    }
  }
});
