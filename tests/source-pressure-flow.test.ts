import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { exampleFlowState, flowRecallTitle, flowStepsTitle, sectionFlowSpeeds, sourcePressureFlowFigures, threePipeSectionsTitle } from "../src/learning/sourcePressureFlow";

it("conserves volume flow and Bernoulli energy in the two horizontal pipes", () => {
  for (const [index, expected] of [[0, [4, 114, 6000]], [1, [2, 108.5, 1500]]] as const) {
    const { areas, speed, pressureKPa, narrowSpeed, narrowKPa, pressureDifference } = exampleFlowState(index);
    expect([narrowSpeed, narrowKPa, pressureDifference]).toEqual(expected);
    expect(areas[0] * speed).toBe(areas[1] * narrowSpeed);
    expect(pressureKPa + speed ** 2 / 2).toBe(narrowKPa + narrowSpeed ** 2 / 2);
  }
  expect(sectionFlowSpeeds).toEqual([2, 6, 4]);
  expect([6, 2, 3].map((area, index) => area * sectionFlowSpeeds[index] * 100)).toEqual([1200, 1200, 1200]);
});

it("reveals the two unknowns separately and links all three figures in both readers", () => {
  const recall = sourcePressureFlowFigures[flowRecallTitle];
  const content = (step: number) => recall.draw(0, step).readout?.join(" ");
  expect(content(0)).not.toMatch(/2 m\/s|108,5 kPa/);
  expect(content(1)).toContain("2 m/s");
  expect(content(1)).not.toContain("108,5 kPa");
  expect(content(2)).toContain("108,5 kPa");
  const guide = studyGuide("basinc");
  const sheet = studyCheatSheet("detail-125");
  for (const reader of [guide, sheet]) {
    for (const title of [flowStepsTitle, flowRecallTitle, threePipeSectionsTitle]) {
      const section = reader?.sections.find((item) => item.title === title);
      expect(section?.figureTitle).toBe(title);
    }
  }
  const example = "İki yatay kesitte denklemleri sırayla kur";
  expect(guide?.examples.find(({ title }) => title === example)?.steps[0].figureTitle).toBe(flowStepsTitle);
  expect(sheet?.examples.find(({ title }) => title === example)?.stepFigures?.[0]).toBe(flowStepsTitle);
});
