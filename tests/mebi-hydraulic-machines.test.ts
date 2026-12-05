import { expect, test } from "vitest";
import { hydraulicFork, hydraulicScissor, hydraulicTipper, scissorArmMetres } from "../src/learning/mebiHydraulicMachines";

test("preserves scissor arm length when rise and spread change", () => {
  const low = hydraulicScissor(25, 1);
  const high = hydraulicScissor(100, 3);
  expect(low.degrees).toBe(30);
  expect(low.height).toBeCloseTo(1);
  expect(high.degrees).toBe(60);
  expect(high.height).toBeCloseTo(3 * Math.sqrt(3));
  for (const { spread, tierHeight } of [low, high]) {
    expect(Math.hypot(spread, tierHeight)).toBeCloseTo(scissorArmMetres);
  }
});

test("keeps the bed pivot fixed and derives piston length from its endpoints", () => {
  const low = hydraulicTipper(0);
  const high = hydraulicTipper(100);
  expect(low.bed).toEqual(high.bed);
  expect(high.angle).toBe(45);
  expect(high.joint.y).toBeGreaterThan(low.joint.y);
  expect(high.length).toBeCloseTo(Math.hypot(high.joint.x - high.base.x, high.joint.y - high.base.y));
  expect(high.length).toBeGreaterThan(low.length);
  expect(hydraulicFork(0).rise).toBe(0);
  expect(hydraulicFork(100).rise).toBe(1.2);
});
