import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { depthPressureTitle, pressureAtDepth } from "../src/learning/hydrostaticPressureReference";

it("adds atmospheric pressure at each depth without changing the water contribution", () => {
  for (const dm of [0, 5, 8, 10]) {
    expect(pressureAtDepth(dm)).toEqual({ depth: dm / 10, gaugeKPa: dm, totalKPa: dm + 100 });
  }
});

it("keeps the same water and atmosphere graph in the lesson and sheet", () => {
  const guide = studyGuide("basinc");
  const sheet = studyCheatSheet("detail-125");
  for (const reader of [guide, sheet]) {
    expect(reader?.sections.find(({ title }) => title === depthPressureTitle)?.figureTitle).toBe(depthPressureTitle);
  }
  const exampleTitle = "Suyun katkısını ve toplam basıncı ayır";
  const step = guide?.examples.find(({ title }) => title === exampleTitle)?.steps[1];
  expect(typeof step === "object" ? step.figureTitle : undefined).toBe(depthPressureTitle);
  expect(sheet?.examples.find(({ title }) => title === exampleTitle)?.stepFigures?.[1]).toBe(depthPressureTitle);
});
