import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { antherSectionTitle, flowerAnatomyTitle, lilyOrgansTitle } from "../src/learning/flowerAntherEvidence";
import { studyGuide } from "../src/learning/guides";
import { sectionFigures, sectionImageFigures } from "../src/learning/sectionFigures/registry";

it("labels the support structures, anther and stigma in separate views", () => {
  const figure = sectionFigures["cicek-yapisi-ureme"][flowerAnatomyTitle];
  const labels = [0, 1, 2].map(step => figure.draw(0, step).els.flatMap(el => el.k === "text" ? [el.s.trim()] : []).filter(Boolean));
  expect(labels).toEqual([
    ["Taç yaprak", "Çanak yaprak", "Çiçek tablası", "Çiçek sapı"],
    ["Başçık", "Sapçık"],
    ["Tepecik", "Dişicik borusu", "Yumurtalık", "Tohum taslağı"],
  ]);
});

it("connects the flower and four pollen regions to credited images in each reader", () => {
  const id = "cicek-yapisi-ureme";
  for (const [title, file, licence] of [
    [lilyOrgansTitle, "lily-anthers-stigma-cc-by-sa.webp", "CC BY-SA 4.0"],
    [antherSectionTitle, "lily-anther-section-cc-by-sa.webp", "CC BY-SA 3.0"],
  ]) {
    const source = sectionImageFigures.get(id)?.get(title);
    const body = readFileSync(new URL(`../src/assets/${file}`, import.meta.url));
    expect(source?.figure.assetSHA256).toBe(createHash("sha256").update(body).digest("hex"));
    expect(source?.licence?.label).toBe(licence);
  }
  for (const reader of [studyGuide(id), studyCheatSheet("detail-354")]) {
    for (const title of [flowerAnatomyTitle, lilyOrgansTitle, antherSectionTitle]) {
      const sections = reader?.sections.filter(section => section.title === title);
      expect(sections).toHaveLength(1);
      expect(sections?.[0].figureTitle).toBe(title);
    }
  }
});
