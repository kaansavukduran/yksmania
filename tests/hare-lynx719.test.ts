import { expect, it } from "vitest";
import { hareLynxRecords, hareLynxTitle } from "../src/learning/hareLynxEvidence";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

it("plots the 91 yearly records on a common numerical scale", () => {
  expect(hareLynxRecords.map(([year]) => year)).toEqual(Array.from({ length: 91 }, (_, index) => 1845 + index));
  const figure = sectionFigures["ekoloji-komunite"][hareLynxTitle];
  expect(figure.param).toMatchObject({ min: 1845, max: 1935, init: 1863 });
  const sample = figure.draw(1863, 0);
  expect(sample.readout).toEqual(["1863 · Tavşan: 152.650 · Vaşak: 14.330 kürk kaydı."]);
  expect(sample.els.filter(item => item.k === "poly").map(item => item.ps.length)).toEqual([91, 91]);
  expect(figure.draw(1886, 0).readout).toEqual(["1886 · Tavşan: 134.860 · Vaşak: 79.350 kürk kaydı."]);
});

it("uses the same record series in both readers for the two peak comparisons", () => {
  for (const reader of [studyGuide("ekoloji-komunite"), studyCheatSheet("detail-326")]) {
    const section = reader?.sections.find(item => item.title === hareLynxTitle);
    expect(section?.table?.rows).toEqual([
      ["1858–1870", "1863 · 152.650", "1867 · 72.770", "4 yıl"],
      ["1881–1890", "1886 · 134.860", "1886 · 79.350", "Aynı yıl"],
    ]);
  }
});
