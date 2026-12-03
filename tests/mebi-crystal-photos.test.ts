import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { crystalSamples, crystalSourceURL } from "../src/learning/mebiCrystalSamples";
import { mebiCrystalPhotos } from "../src/learning/sectionFigures/mebiCrystalPhotos";

it("binds the four observed specimens and locally verified licensed photos", () => {
  expect(crystalSamples.map(({ label, type }) => [label, type])).toEqual([
    ["Halit (NaCl)", "İyonik"], ["Elmas (C)", "Kovalent ağ"], ["Sakkaroz (C₁₂H₂₂O₁₁)", "Moleküler"], ["Altın (Au)", "Metalik"],
  ]);
  for (const [index, key] of ["halite", "diamond", "sugar", "gold"].entries()) {
    const sample = crystalSamples[index];
    const media = mebiCrystalPhotos.get(sample.title)!;
    const bytes = readFileSync(new URL(`../src/assets/mebi-crystal-${key}-cc-by-sa.webp`, import.meta.url));
    expect(createHash("sha256").update(bytes).digest("hex")).toBe(media.figure.assetSHA256);
    expect(media.url).toBe(crystalSourceURL(sample));
    expect(media.credit).toContain(sample.author);
    expect(media.licence).toEqual({
      label: "CC BY-SA 4.0",
      url: "https://creativecommons.org/licenses/by-sa/4.0/",
    });
  }
});
