import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { germinationComparisonTitle, germinationExamples, maizeLeavesTitle, maizeSheathTitle, navyBeanSeriesTitle, peaFourteenDaysTitle, peaSevenDaysTitle } from "../src/learning/germinationObservation";
import { studyGuide } from "../src/learning/guides";
import { sectionFigures, sectionImageFigures } from "../src/learning/sectionFigures/registry";

const lesson = "bitkilerde-dollenme-cimlenme";

it("draws seed storage on the correct side of the actual soil line", () => {
  const figure = sectionFigures[lesson][germinationComparisonTitle];
  expect(figure.steps).toEqual(["Fasulye", "Mısır", "Bezelye"]);
  expect(germinationExamples.map(entry => entry.aboveSoil)).toEqual([true, false, false]);
  for (const [stage, entry] of germinationExamples.entries()) {
    const frame = figure.draw(0, stage);
    const soil = frame.els.find(element => element.k === "seg" && element.tone === "muted" && element.bold);
    if (soil?.k !== "seg") throw new Error("The soil surface is missing");
    const positions = frame.els.flatMap(element => element.k === "seg" && element.tone === "warn" ? [element.a[1]] : []);
    expect(positions).toHaveLength(1);
    expect(positions[0] > soil.a[1]).toBe(entry.aboveSoil);
    expect(frame.readout).toEqual([entry.detail]);
  }
  const corn = figure.draw(0, 1);
  expect(corn.els.some(element => element.k === "text" && element.s === "Tek çenek")).toBe(true);
});

it("retains five licensed photo payloads and pea cotyledon text on both surfaces", () => {
  const photos = [
    [navyBeanSeriesTitle, "bean-series", "CC BY-SA 4.0"],
    [maizeSheathTitle, "maize-sheath", "CC BY-SA 4.0"],
    [maizeLeavesTitle, "maize-leaves", "CC BY-SA 3.0"],
    [peaSevenDaysTitle, "pea-seven", "CC BY-SA 4.0"],
    [peaFourteenDaysTitle, "pea-fourteen", "CC BY-SA 4.0"],
  ];
  for (const [title, file, licence] of photos) {
    const asset = sectionImageFigures.get(lesson)?.get(title);
    const image = readFileSync(new URL(`../src/assets/germination-${file}-cc-by-sa.webp`, import.meta.url));
    expect(asset?.figure.assetSHA256).toBe(createHash("sha256").update(image).digest("hex"));
    expect(asset?.licence?.label).toBe(licence);
  }
  for (const reader of [studyGuide(lesson), studyCheatSheet("detail-356")]) {
    for (const [title] of photos) {
      expect(reader?.sections.filter(section => section.title === title).map(section => section.figureTitle)).toEqual([title]);
    }
    const table = reader?.sections.find(section => section.title === germinationComparisonTitle)?.table;
    expect(table?.rows[2]).toEqual(["Bezelye", "İki çenek", "Toprak altında kalır"]);
  }
});
