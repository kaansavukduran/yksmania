import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { beeFlowerTitle, buffaloPastureTitle, mutualismEvidenceTitle, pollinationEvidenceSteps } from "../src/learning/communityMutualismEvidence";
import { studyGuide } from "../src/learning/guides";
import { sectionFigures, sectionImageFigures } from "../src/learning/sectionFigures/registry";

it("keeps authenticated licensed photos in the two observation sections", () => {
  const images = sectionImageFigures.get("ekoloji-komunite");
  for (const [name, file, dimensions] of [
    [buffaloPastureTitle, "ecology-water-buffalo-cc-by-sa.webp", [1050, 788]],
    [beeFlowerTitle, "ecology-cistus-honeybee-cc-by-sa.webp", [1050, 706]],
  ] as const) {
    const photo = images?.get(name);
    const bytes = readFileSync(new URL(`../src/assets/${file}`, import.meta.url));
    expect(photo?.figure.assetSHA256).toBe(createHash("sha256").update(bytes).digest("hex"));
    expect([photo?.figure.width, photo?.figure.height]).toEqual(dimensions);
    expect(photo?.licence?.url).toContain("creativecommons.org/licenses/by-sa/");
  }
  for (const reader of [studyGuide("ekoloji-komunite"), studyCheatSheet("detail-326")]) {
    const sections = reader?.sections.map(section => section.title);
    expect(sections).toEqual(expect.arrayContaining([buffaloPastureTitle, beeFlowerTitle, mutualismEvidenceTitle]));
  }
});

it("separates the nectar destination from the two steps of pollen transfer", () => {
  const figure = sectionFigures["ekoloji-komunite"][mutualismEvidenceTitle];
  for (const [index, state] of pollinationEvidenceSteps.entries()) {
    const frame = figure.draw(0, index);
    const text = frame.els.flatMap(item => item.k === "text" ? [item.s] : []);
    expect(text).toEqual(expect.arrayContaining([state.origin, ...state.destination.split("\n")]));
    expect(frame.readout).toEqual([state.detail]);
  }
});
