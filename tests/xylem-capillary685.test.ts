import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { capillaryHeightCm, capillaryRiseTitle, leafEdgeDropsTitle, rootPressureStepsTitle, tubeRadii } from "../src/learning/xylemCapillaryEvidence";
import { sectionFigures, sectionImageFigures } from "../src/learning/sectionFigures/registry";

it("uses the inverse radius and cosine relation, in centimetres", () => {
  const [narrow, medium, wide] = tubeRadii.map(radius => capillaryHeightCm(radius, 0));
  expect(narrow).toBeCloseTo(5.943, 2);
  expect(narrow / medium).toBeCloseTo(2, 12);
  expect(narrow / wide).toBeCloseTo(4, 12);
  for (const radius of tubeRadii) {
    expect(capillaryHeightCm(radius, 60)).toBeCloseTo(capillaryHeightCm(radius, 0) / 2, 12);
    expect(capillaryHeightCm(radius, 90)).toBe(0);
  }
});

it("links the three pressure steps, actual leaf photo and capillary model to each reader", () => {
  const id = "bitki-madde-tasinmasi";
  expect(sectionFigures[id][rootPressureStepsTitle].steps).toEqual(["İyon yükleme", "Su girişi", "Pozitif basınç"]);
  const figure = sectionFigures[id][capillaryRiseTitle];
  expect(figure.param).toMatchObject({ min: 0, max: 90, step: 15 });
  expect(figure.draw(0, 0).readout).toEqual([
    "0,25 mm yarıçaplı boru: 5,9 cm yükselme.",
    "0,5 mm yarıçaplı boru: 3 cm yükselme.",
    "1 mm yarıçaplı boru: 1,5 cm yükselme.",
  ]);
  const photo = sectionImageFigures.get(id)?.get(leafEdgeDropsTitle);
  const file = readFileSync(new URL("../src/assets/alchemilla-leaf-edge-drops-cc-by.webp", import.meta.url));
  expect(photo?.figure.assetSHA256).toBe(createHash("sha256").update(file).digest("hex"));
  expect(photo?.licence?.label).toBe("CC BY 1.0");
  for (const reader of [studyGuide(id), studyCheatSheet("detail-349")]) {
    for (const title of [rootPressureStepsTitle, leafEdgeDropsTitle, capillaryRiseTitle]) {
      expect(reader?.sections.find(section => section.title === title)?.figureTitle).toBe(title);
    }
  }
});
