import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { fixedDepthVolumeTitle, preservedPressureDifferenceTitle, sourcePascalPressures, volumeAndPressureAtFixedDepth } from "../src/learning/sourcePressureConditions";

it("holds depth and base area while the container changes its water weight", () => {
  const states = [0, 1, 2].map(volumeAndPressureAtFixedDepth);
  expect(states.map(({ baseKPa, force }) => [baseKPa, force])).toEqual([[2, 40], [2, 40], [2, 40]]);
  expect(states.map(({ weight }) => weight)).toEqual([40, 60, 30]);
  expect(states[1].volume).toBeCloseTo(0.006);
});

it("keeps the 2 kPa depth difference when pressure is added to both points", () => {
  expect(sourcePascalPressures(0)).toEqual({ increment: 0, gauges: [1, 3] });
  expect(sourcePascalPressures(100)).toEqual({ increment: 5, gauges: [6, 8] });
  for (const force of [0, 20, 40, 60, 80, 100]) {
    const { gauges } = sourcePascalPressures(force);
    expect(gauges[1] - gauges[0]).toBe(2);
  }
});

it("links each drawing through both teaching sections and both worked explanations", () => {
  const guide = studyGuide("basinc");
  const sheet = studyCheatSheet("detail-125");
  for (const title of [fixedDepthVolumeTitle, preservedPressureDifferenceTitle]) {
    expect(guide?.sections.find((section) => section.title === title)?.figureTitle).toBe(title);
    expect(sheet?.sections.find((section) => section.title === title)?.figureTitle).toBe(title);
    expect(guide?.examples.filter(({ steps }) => steps.some(({ figureTitle }) => figureTitle === title))).toHaveLength(1);
    expect(sheet?.examples.filter(({ stepFigures }) => stepFigures?.includes(title))).toHaveLength(1);
  }
});
