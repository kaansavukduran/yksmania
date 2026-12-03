import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { pressureMethodLimits, pressureQuickMethods, pressureRatioExample, pressureRatioParts, pressureRatioTitle } from "../src/learning/sourcePressureMethods";

it("changes pressure only by the ratio of the two simultaneous changes", () => {
  expect([0, 1, 2].map(pressureRatioParts)).toEqual([
    { force: 3, area: 2, pressure: 1.5 },
    { force: 1, area: 2, pressure: 0.5 },
    { force: 0.5, area: 0.5, pressure: 1 },
  ]);
});

it("places the nine method rows before the examples and preserves the supporting figure", () => {
  const guide = studyGuide("basinc");
  const sheet = studyCheatSheet("detail-125");
  expect(guide?.quickReference?.title).toBe(pressureQuickMethods.title);
  expect(guide?.quickReference?.table?.rows).toHaveLength(9);
  expect(guide?.sections[0].title).not.toBe(pressureQuickMethods.title);
  expect(sheet?.sections[0].title).toBe(pressureQuickMethods.title);
  expect(sheet?.sections[0].table?.rows).toHaveLength(9);
  for (const reader of [guide, sheet]) {
    const limits = reader?.sections.find(({ title }) => title === pressureMethodLimits.title);
    expect(limits?.table?.rows).toHaveLength(4);
    expect(limits?.figureTitle).toBe(pressureRatioTitle);
  }
  const title = pressureRatioExample.title;
  expect(guide?.examples.find((example) => example.title === title)?.steps[2].figureTitle).toBe(pressureRatioTitle);
  expect(sheet?.examples.find((example) => example.title === title)?.stepFigures?.[2]).toBe(pressureRatioTitle);
});
