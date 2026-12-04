import { expect, it } from "vitest";
import { gravityPairAt } from "../src/learning/mebiGravityPair";

it("gives each mass the same force magnitude with unequal accelerations", () => {
  const initial = gravityPairAt(2);
  expect(initial.force / 1e-10).toBeCloseTo(2.001, 8);
  expect(initial.accelerationA / initial.accelerationB).toBeCloseTo(3, 8);
  expect(initial.relativeForce).toBe(1);
});

it("reduces both forces and both accelerations to one quarter when distance doubles", () => {
  const initial = gravityPairAt(2);
  const final = gravityPairAt(4);
  expect(final.relativeForce).toBe(.25);
  expect(final.force / initial.force).toBe(.25);
  expect(final.accelerationA / initial.accelerationA).toBe(.25);
  expect(final.accelerationB / initial.accelerationB).toBe(.25);
});
