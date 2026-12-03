import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { flytrapObservationTitle, mimosaObservationTitle, nastiComparisonTitle, tulipClosedTitle, tulipOpenTitle, tulipThermonastyTitle } from "../src/learning/nastiObservationEvidence";
import { sectionFigures, sectionImageFigures } from "../src/learning/sectionFigures/registry";

it("keeps the temperature trial, illustrative photographs and directional criterion distinct", () => {
  const id = "bitkilerde-hareket";
  const photos = sectionImageFigures.get(id);
  for (const [title, filename, licence] of [
    [tulipClosedTitle, "tulip-closed-cc0.webp", "CC0 1.0"],
    [tulipOpenTitle, "tulip-open-cc-by-sa.webp", "CC BY-SA 3.0"],
    [mimosaObservationTitle, "mimosa-folding-cc-by.webp", "CC BY 2.5"],
    [flytrapObservationTitle, "dionaea-closing-cc-by-sa.webp", "CC BY-SA 3.0"],
  ]) {
    const file = readFileSync(new URL(`../src/assets/${filename}`, import.meta.url));
    expect(photos?.get(title)?.figure.assetSHA256).toBe(createHash("sha256").update(file).digest("hex"));
    expect(photos?.get(title)?.licence?.label).toBe(licence);
  }
  const model = sectionFigures[id][tulipThermonastyTitle];
  expect(model.steps).toEqual(["5 °C", "20 °C", "Tekrar 5 °C"]);
  expect(model.draw(0, 1).readout?.[0]).toContain("çiçek örtüsü açılır");
  expect(model.draw(0, 2).readout?.[0]).toContain("çiçek örtüsü kapanır");
  for (const reader of [studyGuide(id), studyCheatSheet("detail-352")]) {
    const sections = reader?.sections ?? [];
    for (const title of [tulipThermonastyTitle, tulipClosedTitle, tulipOpenTitle, mimosaObservationTitle, flytrapObservationTitle]) {
      expect(sections.find(section => section.title === title)?.figureTitle).toBe(title);
    }
    const comparison = sections.find(section => section.title === nastiComparisonTitle)?.table;
    expect(comparison?.rowHeaders).toBe(true);
    expect(comparison?.rows[0][0]).toBe("Uyaranın yönü");
    expect(comparison?.rows[3][2]).toContain("Ayırt edici ölçüt yön bağlantısıdır");
  }
});
