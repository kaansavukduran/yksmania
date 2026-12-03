import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { appleFruitTitle, blackberryFruitTitle, cherryFruitTitle, pineappleFruitTitle, seedStorageTitle } from "../src/learning/seedAndFruitStructure";
import { sectionFigures, sectionImageFigures } from "../src/learning/sectionFigures/registry";

const lesson = "bitkilerde-dollenme-cimlenme";

it("draws a different storage tissue and cotyledon count for each seed section", () => {
  const figure = sectionFigures[lesson][seedStorageTitle];
  const labels = (stage: number) => figure.draw(0, stage).els.flatMap(entry => entry.k === "text" ? [entry.s] : []);
  expect(figure.steps).toEqual(["Mısır", "Fasulye"]);
  expect(labels(0)).toEqual(expect.arrayContaining(["Endosperm", "Çenek sayısı 1", "Embriyonik kök"]));
  expect(labels(1)).toEqual(expect.arrayContaining(["Depo çenekleri", "Çenek sayısı 2", "Hipokotil"]));
  expect(labels(1)).not.toContain("Endosperm");
  const cotyledons = (stage: number) => figure.draw(0, stage).els.filter(entry => entry.k === "poly" && entry.tone === "a");
  expect(cotyledons(0)).toHaveLength(1);
  expect(cotyledons(1)).toHaveLength(2);
});

it("keeps the evidence photos and four fruit classifications in both readers", () => {
  const photos = [
    [cherryFruitTitle, "fruit-cherries-cc-by-sa.webp", "CC BY-SA 3.0"],
    [blackberryFruitTitle, "fruit-blackberries-cc-by-sa.webp", "CC BY-SA 4.0"],
    [pineappleFruitTitle, "fruit-pineapple-cc-by.webp", "CC BY 4.0"],
    [appleFruitTitle, "fruit-apple-section-cc-by-sa.webp", "CC BY-SA 4.0"],
  ];
  for (const [title, file, licence] of photos) {
    const asset = sectionImageFigures.get(lesson)?.get(title);
    const bytes = readFileSync(new URL(`../src/assets/${file}`, import.meta.url));
    expect(asset?.figure.assetSHA256).toBe(createHash("sha256").update(bytes).digest("hex"));
    expect(asset?.licence?.label).toBe(licence);
  }
  for (const reader of [studyGuide(lesson), studyCheatSheet("detail-356")]) {
    for (const title of [seedStorageTitle, ...photos.map(([title]) => title)]) {
      expect(reader?.sections.filter(section => section.title === title).map(section => section.figureTitle)).toEqual([title]);
    }
    const table = reader?.sections.find(section => section.title === "Basit, küme ve bileşik meyve")?.table;
    expect(table?.rowHeaders).toBe(true);
    expect(table?.rows.map(row => [row[0], row[2]])).toEqual([
      ["Kiraz", "Basit meyve"],
      ["Böğürtlen", "Küme meyve"],
      ["Ananas", "Bileşik meyve"],
      ["Elma", "Basit ve ek dokulu (yalancı) meyve"],
    ]);
  }
});
