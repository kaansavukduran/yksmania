import { expect, test } from "vitest";
import { polarizedDielectricForces } from "../src/learning/polarizedDielectric";

test("yakın kutbun çekimi uzaktaki itmeden büyüktür", () => {
  const start = polarizedDielectricForces(4);
  const farther = polarizedDielectricForces(8);
  expect(start.farCm).toBe(6);
  expect(start.attraction).toBeCloseTo(0.1125, 7);
  expect(start.repulsion).toBeCloseTo(0.05, 7);
  expect(start.netAttraction).toBeCloseTo(0.0625, 7);
  expect(farther.farCm).toBe(10);
  expect(farther.attraction).toBeCloseTo(start.attraction / 4, 7);
  expect(farther.netAttraction).toBeCloseTo(0.010125, 7);
});
