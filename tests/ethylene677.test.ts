import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { autumnLeafFallTitle, ethyleneVentilationTitle, roseAbscissionResultsTitle, roseAbscissionTitle, roseStudyUrl } from "../src/learning/ethyleneEvidence";
import { studyGuide } from "../src/learning/guides";
import { sectionFigures, sectionImageFigures } from "../src/learning/sectionFigures/registry";

it("ties real photographs and distinct abscission and wilting outcomes to both hormone readers", () => {
  const id = "bitki-hormonlari";
  const photos = sectionImageFigures.get(id);
  for (const [title, filename, licence] of [
    [autumnLeafFallTitle, "autumn-leaf-fall-cc-by.webp", "CC BY 2.0"],
    [roseAbscissionTitle, "rose-abscission-ethylene-study-cc-by.webp", "CC BY 4.0"],
  ]) {
    const file = readFileSync(new URL(`../src/assets/${filename}`, import.meta.url));
    expect(photos?.get(title)?.figure.assetSHA256).toBe(createHash("sha256").update(file).digest("hex"));
    expect(photos?.get(title)?.licence?.label).toBe(licence);
  }
  expect(photos?.get(roseAbscissionTitle)?.url).toBe(roseStudyUrl);
  expect(photos?.get(roseAbscissionTitle)?.figure.alt).toContain("10 cm");

  for (const reader of [studyGuide(id), studyCheatSheet("detail-351")]) {
    for (const title of [autumnLeafFallTitle, roseAbscissionTitle, ethyleneVentilationTitle]) {
      expect(reader?.sections.find(section => section.title === title)?.figureTitle).toBe(title);
    }
    const table = reader?.sections.find(section => section.title === roseAbscissionResultsTitle)?.table;
    expect(table?.rowHeaders).toBe(true);
    expect(table?.rows.map(row => row[1])).toEqual([
      "Yaklaşık 7. gün",
      "Deney sonuna kadar görülmedi. Taç yapraklar soldu veya kurudu.",
      "Yaklaşık 4. gün",
      "Yaklaşık 9. gün",
    ]);
  }
  const model = sectionFigures[id][ethyleneVentilationTitle];
  expect(model.steps).toEqual(["Kapalı kap", "Hava değişimi"]);
  expect(model.draw(0, 0).readout?.[0]).toContain("Üretim hızı aynı kalsa bile");
  expect(model.draw(0, 1).readout?.[0]).toContain("hâlâ etilen üretebilir");
});
