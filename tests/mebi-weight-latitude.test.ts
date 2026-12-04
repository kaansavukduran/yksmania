import { expect, it } from "vitest";
import { latitudeWeightAt } from "../src/learning/mebiWeightLatitude";

it("keeps the same mass as its weight changes with location", () => {
  expect(latitudeWeightAt(4, 0).weight).toBeCloseTo(39.12, 9);
  expect(latitudeWeightAt(4, 2).weight).toBeCloseTo(39.36, 9);
  expect(latitudeWeightAt(4, 2).weight - latitudeWeightAt(4, 0).weight).toBeCloseTo(.24, 9);
});

it("doubles the weight at fixed gravity if the mass doubles", () => {
  expect(latitudeWeightAt(6, 1).weight).toBe(2 * latitudeWeightAt(3, 1).weight);
});
