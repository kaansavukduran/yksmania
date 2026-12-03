import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { blueberryAuxinTitle, blueberryControlTitle, blueberryResultsTitle, hormoneExamplesTitle } from "../src/learning/auxinExperimentEvidence";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { sectionFigures, sectionImageFigures } from "../src/learning/sectionFigures/registry";

const lesson = "bitki-hormonlari";

it("uses the control and auxin photographs and separates all three reported outcomes", () => {
  const readers = [studyGuide(lesson), studyCheatSheet("detail-351")];
  for (const [title, filename] of [
    [blueberryControlTitle, "blueberry-control-auxin-study-cc-by.webp"],
    [blueberryAuxinTitle, "blueberry-iba-auxin-study-cc-by.webp"],
  ]) {
    const photo = sectionImageFigures.get(lesson)?.get(title);
    expect(photo?.figure.assetSHA256).toBe(createHash("sha256").update(readFileSync(new URL(`../src/assets/${filename}`, import.meta.url))).digest("hex"));
    expect(photo?.licence?.label).toBe("CC BY 4.0");
    expect(photo?.figure.alt).toContain("2 cm");
    expect(photo?.figure.alt).toContain("5 mm");
    for (const reader of readers) expect(reader?.sections.find(section => section.title === title)?.figureTitle).toBe(title);
  }
  for (const reader of readers) {
    const pattern = reader?.sections.find(section => section.title === blueberryResultsTitle)?.table;
    expect(pattern?.rowHeaders).toBe(true);
    expect(pattern?.rows.map(row => row[0])).toEqual(["Köklenen çeliklerin oranı", "Çelik başına ortalama kök sayısı", "Ortalama kök uzunluğu"]);
    expect(pattern?.rows[2][1]).toContain("anlamlı bir fark gösterilemedi");
  }
  const model = sectionFigures[lesson][hormoneExamplesTitle];
  expect(model.steps).toEqual(["Oksin", "Giberellin", "Sitokinin", "Absisik asit", "Etilen"]);
  expect(model.draw(0, 0).readout?.[0]).toContain("yeni köklerin oluşmasına");
  expect(model.draw(0, 4).readout?.[0]).toContain("meyvelerin olgunlaşmasına");
});
