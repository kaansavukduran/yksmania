import { expect, it } from "vitest";
import { motionSample } from "../src/learning/mebiMotionTypes";

it("samples translation, rotation and a fixed-end string on the same clock", () => {
  expect(motionSample(0)).toEqual({ travel: 0, angle: 0, midpoint: 0 });
  expect(motionSample(.5)).toEqual({ travel: .4, angle: 22.5, midpoint: 1 });
  expect(motionSample(1.5).midpoint).toBe(-1);
  expect(motionSample(2).angle).toBe(90);
  expect(motionSample(2).midpoint).toBeCloseTo(0, 12);
  expect(motionSample(4).travel).toBe(3.2);
});
