import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { dodderObservationTitle, matureForestTitle, mistletoeObservationTitle, plantHostCases, plantHostExchangeTitle, successionStartTitle } from "../src/learning/plantParasitismEvidence";
import { sectionFigures, sectionImageFigures } from "../src/learning/sectionFigures/registry";

it("preserves the three observed roles and the two-way lesson entry points", () => {
  const photos = sectionImageFigures.get("ekoloji-komunite");
  for (const [title, file] of [
    [mistletoeObservationTitle, "ecology-mistletoe-apple-pd.webp"],
    [dodderObservationTitle, "ecology-dodder-cc-by-sa.webp"],
    [matureForestTitle, "ecology-hoh-mature-forest-cc-by-sa.webp"],
  ]) {
    const bytes = readFileSync(new URL(`../src/assets/${file}`, import.meta.url));
    const photo = photos?.get(title);
    expect(photo?.figure.assetSHA256).toBe(createHash("sha256").update(bytes).digest("hex"));
    expect(photo?.url).toContain("commons.wikimedia.org/wiki/File:");
  }
  const section = studyCheatSheet("detail-326")?.sections.find(item => item.title === successionStartTitle);
  expect(section?.figureTitle).toBe(successionStartTitle);
  for (const reader of [studyGuide("ekoloji-komunite"), studyCheatSheet("detail-326")]) {
    expect(reader?.sections.map(section => section.title)).toEqual(expect.arrayContaining([mistletoeObservationTitle, dodderObservationTitle, matureForestTitle, plantHostExchangeTitle]));
  }
});

it("distinguishes host sugar dependence from water and mineral uptake", () => {
  const figure = sectionFigures["ekoloji-komunite"][plantHostExchangeTitle];
  for (const [step, example] of plantHostCases.entries()) {
    const frame = figure.draw(0, step);
    const labels = frame.els.flatMap(element => element.k === "text" ? [element.s] : []);
    expect(labels).toEqual(expect.arrayContaining(["Emeç bağlantısı", example.lower, ...example.material.split("\n")]));
    expect(labels.includes("ve şekerler")).toBe(step === 1);
    expect(frame.readout).toEqual([example.detail]);
  }
});
