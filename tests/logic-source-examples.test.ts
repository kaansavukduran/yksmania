import { expect, it } from "vitest";
import { topicPatternSummary } from "../src/domain/osymPatterns";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { divisorCounterexampleTitle, implicationFigureTitle, implicationSignsTitle } from "../src/learning/logicSourceExamples";
import { osymRows } from "../src/learning/osym";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

it("shows the only false implication row when selected", () => {
  const figure = sectionFigures["mantik-onerme"][implicationFigureTitle];
  expect([0, 1, 2, 3].map((step) => figure.draw(0, step).readout?.[0])).toEqual([
    "Öncül 1, sonuç 1. Koşul doğru.",
    "Öncül 1, sonuç 0. Koşul yanlış.",
    "Öncül 0, sonuç 1. Koşul doğru.",
    "Öncül 0, sonuç 0. Koşul doğru.",
  ]);
  const [x, y, z] = [-3, 6, -2];
  expect([2 * x + y === 0, x < z, z > 0]).toEqual([true, true, false]);
  expect([24 % 3, 24 % 4, 24 % (3 + 4)]).toEqual([0, 0, 3]);
});

it("connects two verified AYT questions to the existing logic lesson and sheet", () => {
  const matches = topicPatternSummary(osymRows, "detail-224", "AYT")?.matches;
  expect(matches).toEqual(expect.arrayContaining([
    expect.objectContaining({ y: 2018, test: "Matematik", q: 5, physicalPage: 26, a: "A" }),
    expect.objectContaining({ y: 2018, test: "Matematik", q: 6, physicalPage: 26, a: "D" }),
  ]));
  const examples = studyCheatSheet("detail-224")?.examples ?? [];
  for (const title of [implicationSignsTitle, divisorCounterexampleTitle]) {
    expect(examples.find((example) => example.title === title)?.stepFigures)
      .toEqual([implicationFigureTitle, undefined, undefined]);
  }
});
