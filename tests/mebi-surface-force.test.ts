import { expect, it } from "vitest";
import { verticalSurfaceForce } from "../src/learning/mebiSurfaceObservation";

it("uses the upward components from both symmetric contact edges", () => {
  expect(verticalSurfaceForce(0)).toBe(0);
  expect(verticalSurfaceForce(30)).toBeCloseTo(.0018, 12);
  expect(verticalSurfaceForce(45)).toBeCloseTo(.0036 / Math.sqrt(2), 12);
  expect(verticalSurfaceForce(90)).toBeCloseTo(.0036, 12);
});
