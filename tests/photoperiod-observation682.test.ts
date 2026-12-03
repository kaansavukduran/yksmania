import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { describeNight, mustardFlowersTitle, mustardSeedlingTitle, nightComparisonTitle, nightExamples, photoperiodTypesTitle, strawberryFlowersTitle, strawberryLeavesTitle } from "../src/learning/photoperiodObservationEvidence";
import { sectionFigures, sectionImageFigures } from "../src/learning/sectionFigures/registry";

it("uses a complete 24-hour cycle and compares the uninterrupted dark period", () => {
  for (const example of nightExamples) {
    let end = 0;
    for (const [start, finish] of example.segments) {
      expect(start).toBe(end);
      expect(finish).toBeGreaterThan(start);
      end = finish;
    }
    expect(end).toBe(24);
  }
  expect(nightExamples.map(describeNight).map(({ longest, strawberry, mustard }) => [longest, strawberry, mustard]))
    .toEqual([[8, false, true], [14, true, false], [7, false, true]]);
  expect(describeNight(nightExamples[2]).darkText).toBe("7 ve 6,5");
  expect(describeNight({ name: "Kritik örnek", segments: [[0, 14, true], [14, 24, false]] }))
    .toMatchObject({ longest: 10, strawberry: false, mustard: false });
});

it("links four real photographs, model and type table to both readers", () => {
  const id = "bitki-fotoperiyodizm";
  const photos = sectionImageFigures.get(id);
  const subjects = [
    [strawberryLeavesTitle, "strawberry-leaves", "CC BY-SA 3.0"],
    [strawberryFlowersTitle, "strawberry-flowers", "CC BY-SA 3.0"],
    [mustardSeedlingTitle, "mustard-seedling", "CC BY-SA 4.0"],
    [mustardFlowersTitle, "mustard-flowers", "CC BY-SA 4.0"],
  ];
  for (const [title, filename, licence] of subjects) {
    const file = readFileSync(new URL(`../src/assets/${filename}-photoperiod-cc-by-sa.webp`, import.meta.url));
    expect(photos?.get(title)?.figure.assetSHA256).toBe(createHash("sha256").update(file).digest("hex"));
    expect(photos?.get(title)?.licence?.label).toBe(licence);
  }
  expect(sectionFigures[id][nightComparisonTitle].steps).toEqual(nightExamples.map(choice => choice.name));
  for (const reader of [studyGuide(id), studyCheatSheet("detail-353")]) {
    const sections = reader?.sections ?? [];
    for (const title of [nightComparisonTitle, ...subjects.map(([title]) => title)]) {
      expect(sections.find(section => section.title === title)?.figureTitle).toBe(title);
    }
    const table = sections.find(section => section.title === photoperiodTypesTitle)?.table;
    expect(table?.rowHeaders).toBe(true);
    expect(table?.rows.map(row => row[0])).toEqual(["Kısa gün", "Uzun gün", "Gün nötr"]);
  }
});
