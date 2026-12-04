import { describe, expect, it } from "vitest";
import { distanceAlongPath, motionPaths, pointsA, pointsB } from "../src/learning/mebiMotionPaths";

describe("MEBİ motion paths", () => {
  it("changes the travelled distance with the route", () => {
    expect(motionPaths.map(distanceAlongPath)).toEqual([7, 9, 11]);
  });

  it("keeps the initial and final positions and displacement fixed", () => {
    for (const path of motionPaths) {
      expect(path[0]).toEqual(pointsA);
      expect(path.at(-1)).toEqual(pointsB);
    }
    const difference = [pointsB[0] - pointsA[0], pointsB[1] - pointsA[1]];
    expect(difference).toEqual([4, 3]);
    expect(Math.hypot(...difference)).toBe(5);
  });
});
