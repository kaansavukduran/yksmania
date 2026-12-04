import { describe, expect, it } from "vitest";
import { tripAverages } from "../src/learning/mebiTripAverages";

describe("two-leg route averages", () => {
  it("uses the sum of durations and the appropriate distance for each average", () => {
    expect(tripAverages(2)).toEqual({
      elapsed: 5, distance: 7, displacement: 5, speed: 1.4, velocityMagnitude: 1,
      velocityEast: .8, velocityNorth: .6,
    });
  });

  it("keeps the spatial relation fixed while changing both averages", () => {
    const first = tripAverages(1);
    const last = tripAverages(5);
    expect(first.distance).toBe(last.distance);
    expect(first.displacement).toBe(last.displacement);
    expect(first.speed).toBe(1.75);
    expect(last.speed).toBe(.875);
    expect(Math.hypot(last.velocityEast, last.velocityNorth)).toBe(last.velocityMagnitude);
  });
});
