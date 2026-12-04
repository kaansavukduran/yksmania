import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { ovarianAnatomyTitle, ovarianRegions, oviductCiliaTitle, oviductJourneyTitle, oviductSectionTitle } from "../src/learning/oviductAnatomy";
import { sectionFigures, sectionImageFigures } from "../src/learning/sectionFigures/registry";

const id = "ureme-kadin-organlar";

it("draws bilateral anatomy and distinguishes cleavage from the implanted blastocyst", () => {
  const figures = sectionFigures[id];
  expect(figures[ovarianAnatomyTitle].steps).toEqual(ovarianRegions.map(region => region.title));
  expect(figures[ovarianAnatomyTitle].draw(0, 0).els.filter(item => item.k === "circle" && item.r === 24)).toHaveLength(2);
  const journey = figures[oviductJourneyTitle];
  const cleavage = journey.draw(0, 3);
  const implant = journey.draw(0, 4);
  expect(cleavage.els.filter(item => item.k === "circle" && item.tone === "warn" && item.r === 5)).toHaveLength(4);
  expect(implant.els.filter(item => item.k === "circle" && item.tone === "warn" && item.r === 5)).toHaveLength(0);
  expect(implant.els.some(item => item.k === "text" && item.s === "Blastokist boşluğu")).toBe(true);
  expect(implant.readout?.[0]).toContain("Blastokist rahmin iç tabakasına yerleşir");
});

it("connects the corrected pathway, follicle, and two human micrographs in both readers", () => {
  const photos = [
    [oviductSectionTitle, "reproduction-oviduct-section-cc-by-sa.webp", "CC BY-SA 2.0"],
    [oviductCiliaTitle, "reproduction-oviduct-cilia-cc0.webp", "CC0 1.0"],
  ];
  for (const [title, file, licence] of photos) {
    const asset = sectionImageFigures.get(id)?.get(title);
    const bytes = readFileSync(new URL(`../src/assets/${file}`, import.meta.url));
    expect(asset?.figure.assetSHA256).toBe(createHash("sha256").update(bytes).digest("hex"));
    expect(asset?.licence?.label).toBe(licence);
  }
  for (const reader of [studyGuide(id), studyCheatSheet("detail-322")]) {
    for (const title of [
      ovarianAnatomyTitle, oviductJourneyTitle, "Folikülde oosit ile destek hücrelerini ayır", "Serviks, vajina ve üretranın ayrı açıklıkları", ...photos.map(([title]) => title),
    ]) expect(reader?.sections.filter(section => section.title === title).map(section => section.figureTitle)).toEqual([title]);
  }
});
