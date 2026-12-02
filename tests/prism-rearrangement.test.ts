import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { prismRearrangement, prismRearrangementTitle } from "../src/learning/prismPressureRearrangement";

it("counts all weights and only the areas on the ground", () => {
  const expected = [[1, 1, "P"], [0.5, 0.5, "P"], [1, 1, "P"], [1, 0.5, "2P"]];
  expect(expected.map((_, i) => {
    const { weight, area, relativePressure } = prismRearrangement(i);
    return [weight, area, relativePressure];
  })).toEqual(expected);
});

it("pairs the source comparison table and example with both normal readers", () => {
  const guide = studyGuide("basinc");
  const sheet = studyCheatSheet("detail-125");
  for (const reader of [guide, sheet]) {
    expect(reader?.sections.find(({ title }) => title === prismRearrangementTitle)?.table?.rows).toHaveLength(4);
  }
  const title = "Kesilmiş prizmanın basıncını karşılaştır";
  const first = guide?.examples.find((example) => example.title === title)?.steps[0];
  expect(typeof first === "object" ? first.figureTitle : undefined).toBe(prismRearrangementTitle);
  expect(sheet?.examples.find((example) => example.title === title)?.stepFigures?.[0]).toBe(prismRearrangementTitle);
});
