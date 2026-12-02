import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { blockContactState, blockSupportTitle, faceComparisonTitle, solidPressureContactFigures } from "../src/learning/solidPressureContact";

it("preserves the actual contact force through pulling, release, and pushing", () => {
  expect(blockContactState(-30)).toEqual({ support: 110, pressure: 5500, lifts: false });
  expect(blockContactState(0)).toEqual({ support: 80, pressure: 4000, lifts: false });
  expect(blockContactState(30)).toEqual({ support: 50, pressure: 2500, lifts: false });
  expect(blockContactState(80)).toEqual({ support: 0, pressure: 0, lifts: false });
  expect(blockContactState(100)).toEqual({ support: 0, pressure: 0, lifts: true });
  for (let force = -30; force <= 100; force += 10) {
    const { support, pressure } = blockContactState(force);
    expect(support).toBeGreaterThanOrEqual(0);
    expect(pressure * 0.02).toBeCloseTo(support);
    if (force < 80) expect(support + force).toBe(80);
  }
});

it("attaches the two exact faces, conversion table and step figure to both readers", () => {
  const comparison = solidPressureContactFigures[faceComparisonTitle];
  expect(comparison.draw(0, 0).readout?.[0]).toMatch(/0,02 m².*3\.000 Pa/);
  expect(comparison.draw(0, 1).readout?.[0]).toMatch(/0,01 m².*6\.000 Pa/);
  const guide = studyGuide("basinc");
  const sheet = studyCheatSheet("detail-125");
  for (const reader of [guide, sheet]) {
    expect(reader?.sections.find(({ title }) => title === faceComparisonTitle)?.table?.rows).toHaveLength(3);
  }
  const firstTitle = "Santimetrekareden pascala geç";
  expect(guide?.examples.find(({ title }) => title === firstTitle)?.answer).toBe("4000 Pa = 4 kPa.");
  expect(sheet?.examples.find(({ title }) => title === firstTitle)?.answer).toBe("4000 Pa = 4 kPa. 4000 Pa · 0,015 m² = 60 N.");
  const secondTitle = "Destek varken zemindeki basınç";
  expect(guide?.examples.filter(({ answer }) => answer.startsWith("2500 Pa"))).toHaveLength(1);
  expect(sheet?.examples.filter(({ answer }) => answer.startsWith("2500 Pa"))).toHaveLength(1);
  const guidedStep = guide?.examples.find(({ title }) => title === secondTitle)?.steps[1];
  expect(typeof guidedStep === "object" ? guidedStep.figureTitle : undefined).toBe(blockSupportTitle);
  expect(sheet?.examples.find(({ title }) => title === secondTitle)?.stepFigures?.[1]).toBe(blockSupportTitle);
});
