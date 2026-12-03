import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { hydraulicTransfer, hydraulicWorkTitle, wallAndBaseForces, wallForceTitle } from "../src/learning/sourcePressureSurfaceWork";

it("conserves ideal hydraulic volume and work at every visible position", () => {
  for (const x of [0, 5, 10, 15, 20]) {
    const state = hydraulicTransfer(x);
    expect(100 * state.wideDistanceCM).toBeCloseTo(5 * x);
    expect(state.inputWork).toBeCloseTo(state.outputWork);
  }
  expect(hydraulicTransfer(20)).toEqual({ wideForce: 1200, wideDistanceCM: 1, transferredCM3: 100, inputWork: 12, outputWork: 12 });
});

it("uses the center depth and wet area for the upright wall", () => {
  expect(wallAndBaseForces(60)).toEqual({ depth: 0.6, peakKPa: 6, meanKPa: 3, wetArea: 0.3, baseForce: 1200, wallForce: 900 });
  for (const height of [20, 40, 80]) {
    const { depth, wallForce, baseForce } = wallAndBaseForces(height);
    expect(wallForce).toBeCloseTo(2500 * depth ** 2);
    expect(baseForce).toBeCloseTo(2000 * depth);
  }
});

it("uses each exact diagram in the corresponding worked steps for both readers", () => {
  const guide = studyGuide("basinc");
  const sheet = studyCheatSheet("detail-125");
  for (const [title, figure] of [
    ["Büyük pistonun kuvvetini ve kısa yolunu bul", hydraulicWorkTitle],
    ["Yatay taban ile ıslak duvarı ayrı hesapla", wallForceTitle],
  ]) {
    const step = guide?.examples.find((example) => example.title === title)?.steps[0];
    expect(typeof step === "object" ? step.figureTitle : undefined).toBe(figure);
    expect(sheet?.examples.find((example) => example.title === title)?.stepFigures?.[0]).toBe(figure);
  }
});
