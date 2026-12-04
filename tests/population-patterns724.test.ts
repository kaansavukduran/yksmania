import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { distributionCases, distributionSampleTitle, populationSample, shorePopulationTitle, wolfPackTitle } from "../src/learning/populationDistributionEvidence";
import { cactusSpacingTitle, daisySpacingTitle, penguinSpacingTitle, pineSpacingTitle, populationBalanceTitle } from "../src/learning/populationFieldPatterns";
import { sectionFigures, sectionImageFigures } from "../src/learning/sectionFigures/registry";

const photos = [
  [shorePopulationTitle, "ecology-tofino-sea-stars-cc-by-sa.webp"],
  [wolfPackTitle, "ecology-yellowstone-wolf-pack-pd.webp"],
  [penguinSpacingTitle, "ecology-king-penguin-colony-cc-by-sa.webp"],
  [pineSpacingTitle, "ecology-pine-plantation-cc-by.webp"],
  [daisySpacingTitle, "ecology-daisy-meadow-cc-by-sa.webp"],
  [cactusSpacingTitle, "ecology-saguaro-ironwood-pd.webp"],
] as const;

it("binds each field observation to authentic bytes in the lesson and sheet", () => {
  const pictureSet = sectionImageFigures.get("ekoloji-populasyon");
  for (const [title, file] of photos) {
    const bytes = readFileSync(new URL(`../src/assets/${file}`, import.meta.url));
    expect(pictureSet?.get(title)?.figure.assetSHA256).toBe(createHash("sha256").update(bytes).digest("hex"));
  }
  for (const reader of [studyGuide("ekoloji-populasyon"), studyCheatSheet("detail-327")]) {
    expect(reader?.sections.find(section => section.title === populationBalanceTitle)?.figureTitle).toBe(populationBalanceTitle);
    expect(reader?.sections.map(section => section.title)).toEqual(expect.arrayContaining(photos.map(([title]) => title)));
  }
});

it("separates point pattern, sample count and density for equal total areas", () => {
  const figure = sectionFigures["ekoloji-populasyon"][distributionSampleTitle];
  const expected = [[9, 0, 0, 7], [4, 4, 4, 4], [5, 3, 3, 5]];
  for (const [index, model] of distributionCases.entries()) {
    expect(model.points).toHaveLength(16);
    expect(new Set(model.points.map(point => point.join(","))).size).toBe(16);
    for (const sample of [1, 2, 3, 4]) {
      const count = expected[index][sample - 1];
      expect(populationSample(index, sample)).toEqual({ count, localDensity: count / 16, totalDensity: 0.25 });
      const frame = figure.draw(sample, index);
      expect(frame.els.filter(element => element.k === "circle")).toHaveLength(16);
      const text = frame.els.flatMap(element => element.k === "text" ? [element.s] : []);
      expect(text).toContain(`Kare ${sample} · ${count} birey / 16 m²`);
    }
  }
});
