import { expect, it } from "vitest";
import { plateConnectionRatios, plateConnectionTitle } from "../src/learning/plateConnectionEvidence";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";

it("keeps voltage fixed when connected and charge fixed when disconnected", () => {
  expect(plateConnectionRatios(2, true)).toEqual({ gap: 2, capacitance: 0.5, voltage: 1, charge: 0.5, field: 0.5 });
  expect(plateConnectionRatios(2, false)).toEqual({ gap: 2, capacitance: 0.5, voltage: 2, charge: 1, field: 1 });
  for (const connected of [true, false]) {
    for (const gap of [1, 1.5, 2, 2.5, 3]) {
      const state = plateConnectionRatios(gap, connected);
      expect(state.voltage).toBeCloseTo(state.field * state.gap);
      expect(state.charge).toBeCloseTo(state.capacitance * state.voltage);
    }
  }
});
it("uses matching figures in the guide and the separately opened study sheet", () => {
  const guide = studyGuide("duzgun-alan-paralel-levhalar")!;
  const sheet = studyCheatSheet("detail-378")!;
  expect(guide.sections.find(section => section.title === plateConnectionTitle)?.figureTitle).toBe(plateConnectionTitle);
  expect(sheet.sections.find(section => section.title === plateConnectionTitle)?.figureTitle).toBe(plateConnectionTitle);
  expect(sheet.examples.find(example => example.title === "Aynı aralık, iki farklı alan")?.stepFigures).toEqual([plateConnectionTitle, plateConnectionTitle]);
});
