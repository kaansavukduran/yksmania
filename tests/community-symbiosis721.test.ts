import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { anemoneObservationTitle, lichenObservationTitle, symbiosisExchangeCases, symbiosisExchangeTitle } from "../src/learning/communitySymbiosisEvidence";
import { studyGuide } from "../src/learning/guides";
import { cloverNodulesTitle } from "../src/learning/rootMineralEvidence";
import { sectionFigures, sectionImageFigures } from "../src/learning/sectionFigures/registry";

it("binds the three source observations and matching credits to both learning readers", () => {
  const imageSet = sectionImageFigures.get("ekoloji-komunite");
  for (const [title, file] of [
    [cloverNodulesTitle, "clover-nodules-cc-by-sa.webp"],
    [lichenObservationTitle, "ecology-yellow-lichen-cc-by-sa.webp"],
    [anemoneObservationTitle, "ecology-clownfish-anemone-pd.webp"],
  ]) {
    const bytes = readFileSync(new URL(`../src/assets/${file}`, import.meta.url));
    const image = imageSet?.get(title);
    expect(image?.figure.assetSHA256).toBe(createHash("sha256").update(bytes).digest("hex"));
    expect(image?.figure.title).toBe(title);
    expect(image?.credit).toContain("Wikimedia Commons");
  }
  for (const reader of [studyGuide("ekoloji-komunite"), studyCheatSheet("detail-326")]) {
    const sections = reader?.sections.map(section => section.title);
    expect(sections).toEqual(expect.arrayContaining([cloverNodulesTitle, lichenObservationTitle, anemoneObservationTitle, symbiosisExchangeTitle]));
    const table = reader?.sections.find(section => section.title === symbiosisExchangeTitle)?.table;
    expect(table?.rowHeaders).toBe(true);
    expect(table?.rows).toEqual([
      ["Baklagil ve bakteri", "Bağlanmış azot", "Karbonlu besin"],
      ["Liken", "Fotosentez ürünleri", "Nem tutan ortam"],
      ["Anemon ve balık", "Sığınak", "Savunmaya katkı"],
      ["Akasya ve karınca", "Barınak ve nektar", "Otçullara karşı savunma"],
    ]);
  }
});

it.each(symbiosisExchangeCases)("shows both directions for $name", example => {
  const figure = sectionFigures["ekoloji-komunite"][symbiosisExchangeTitle];
  const frame = figure.draw(0, symbiosisExchangeCases.indexOf(example));
  const texts = frame.els.flatMap(element => element.k === "text" ? [element.s] : []);
  expect(texts).toEqual(expect.arrayContaining([example.upper, example.lower, ...example.down.split("\n"), ...example.up.split("\n")]));
  expect(frame.readout).toEqual([example.detail]);
});
