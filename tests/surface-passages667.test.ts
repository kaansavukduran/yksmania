import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { hydathodeSection, lenticelSection, passageComparisonSection, rosePrickleSection } from "../src/learning/surfacePassagesEvidence";
import { sectionFigureDefinition, sectionImageFigures } from "../src/learning/sectionFigures/registry";

it("preserves the passage photographs and the semantic comparison in both readings", () => {
  const lesson = "bitki-ortu-doku";
  const readers = [studyGuide(lesson), studyCheatSheet("detail-345")];
  for (const [title, file, licence] of [
    [hydathodeSection, "strawberry-guttation-cc-by-sa.webp", "CC BY-SA 4.0"],
    [rosePrickleSection, "rose-prickles-cc-by.webp", "CC BY 2.0"],
    [lenticelSection, "rowan-lenticels-cc-by.webp", "CC BY 4.0"],
  ]) {
    const photo = sectionImageFigures.get(lesson)?.get(title);
    const bytes = readFileSync(new URL(`../src/assets/${file}`, import.meta.url));
    expect(photo?.figure.assetSHA256).toBe(createHash("sha256").update(bytes).digest("hex"));
    expect(photo?.licence?.label).toBe(licence);
    for (const reader of readers) expect(reader?.sections.find(section => section.title === title)?.figureTitle).toBe(title);
  }
  for (const reader of readers) {
    const comparison = reader?.sections.find(section => section.title === passageComparisonSection);
    expect(comparison?.table).toMatchObject({ layout: "table", headers: ["Ölçüt", "Stoma", "Hidatot", "Lentisel"] });
    expect(comparison?.figureTitle).toBe(passageComparisonSection);
  }
  const figures = sectionFigureDefinition(lesson, passageComparisonSection);
  expect(figures?.steps).toEqual(["Stoma", "Hidatot", "Lentisel"]);
  expect(figures?.draw(0, 0).readout?.[0]).toContain("buhar hâlinde");
  expect(figures?.draw(0, 1).readout?.[0]).toContain("Damla sıvıdır");
  expect(figures?.draw(0, 2).readout?.[0]).toContain("gaz geçişine katkı");
});
