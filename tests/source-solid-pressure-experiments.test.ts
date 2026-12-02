import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { experimentPressure, pressureExperimentTitle, pulleyContactTitle, pulleyGroundForces } from "../src/learning/sourceSolidPressureExperiments";

it("models separate ground forces with the same upward rope tension", () => {
  expect(pulleyGroundForces(0)).toEqual({ loadReaction: 180, loadPressure: 3000, studentReaction: 420 });
  expect(pulleyGroundForces(60)).toEqual({ loadReaction: 120, loadPressure: 2000, studentReaction: 360 });
  expect(pulleyGroundForces(120)).toEqual({ loadReaction: 60, loadPressure: 1000, studentReaction: 300 });
});

it("holds weight or area constant and shares the source table with the lesson and paper", () => {
  expect([0, 1, 2].map(experimentPressure)).toEqual([20, 25, 16]);
  for (const reader of [studyGuide("basinc"), studyCheatSheet("detail-125")]) {
    const actual = reader?.sections.find(({ title }) => title === pressureExperimentTitle);
    expect(actual?.figureTitle).toBe(pressureExperimentTitle);
    expect(actual?.table?.rows).toEqual([["Duru", "480 N", "0,024 m²"], ["Sarp", "600 N", "0,024 m²"], ["Lina", "480 N", "0,03 m²"]]);
    expect(reader?.sections.find(({ title }) => title === pulleyContactTitle)?.figureTitle).toBe(pulleyContactTitle);
  }
});
