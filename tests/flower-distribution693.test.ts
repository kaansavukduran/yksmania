import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { femaleKiwiTitle, flowerDistributions, flowerDistributionTitle, lilyOvaryTitle, maleKiwiTitle, tigerLilyTitle } from "../src/learning/flowerDistribution";
import { studyGuide } from "../src/learning/guides";
import { sectionFigures, sectionImageFigures } from "../src/learning/sectionFigures/registry";

const lesson = "cicek-yapisi-ureme";

it("keeps flower types constant and changes how many individual plants bear them", () => {
  const def = sectionFigures[lesson][flowerDistributionTitle];
  expect(flowerDistributions.map(entry => entry.individuals.length)).toEqual([1, 2]);
  for (const [stage, entry] of flowerDistributions.entries()) {
    const labels = def.draw(0, stage).els.flatMap(el => el.k === "text" ? [el.s] : []);
    expect(labels.filter(label => /^Birey /.test(label))).toHaveLength(entry.individuals.length);
    expect(labels.filter(label => label === "Erkek çiçek" || label === "Dişi çiçek")).toEqual(["Erkek çiçek", "Dişi çiçek"]);
  }
});

it("links the classification table and four credited observations in both readers", () => {
  const photos = [
    [lilyOvaryTitle, "lily-ovary-section-cc-by-sa.webp", "CC BY-SA 4.0"],
    [tigerLilyTitle, "tiger-lily-organs-cc0.webp", "CC0 1.0"],
    [maleKiwiTitle, "kiwi-male-cc-by-sa.webp", "CC BY-SA 4.0"],
    [femaleKiwiTitle, "kiwi-female-cc-by.webp", "CC BY 3.0"],
  ];
  for (const [title, file, licence] of photos) {
    const asset = sectionImageFigures.get(lesson)?.get(title);
    const bytes = readFileSync(new URL(`../src/assets/${file}`, import.meta.url));
    expect(asset?.figure.assetSHA256).toBe(createHash("sha256").update(bytes).digest("hex"));
    expect(asset?.licence?.label).toBe(licence);
  }
  for (const reader of [studyGuide(lesson), studyCheatSheet("detail-354")]) {
    for (const [title] of [[flowerDistributionTitle], ...photos]) {
      const sections = reader?.sections.filter(section => section.title === title);
      expect(sections).toHaveLength(1);
      expect(sections?.[0].figureTitle).toBe(title);
    }
    expect(reader?.sections.find(section => section.title === flowerDistributionTitle)?.table?.rows.map(row => row[0])).toEqual([
      "Tamlık", "Eşeylilik", "Evciklilik",
    ]);
  }
});
