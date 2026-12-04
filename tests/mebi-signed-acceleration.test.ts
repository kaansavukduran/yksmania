import { describe, expect, it } from "vitest";
import { acceleratedMotionAt, accelerationTimes } from "../src/learning/mebiSignedAcceleration";

describe("signed constant acceleration", () => {
  it("distinguishes the equal-time position sequences for speeding up and slowing down", () => {
    expect(accelerationTimes.map(time => acceleratedMotionAt(0, time).position)).toEqual([0, 1, 4, 9]);
    expect(accelerationTimes.map(time => acceleratedMotionAt(2, time).position)).toEqual([0, 5, 8, 9]);
  });

  it("uses negative acceleration to increase speed in the negative direction", () => {
    expect(acceleratedMotionAt(1, 2)).toMatchObject({
      position: -4, velocity: -4, acceleration: -2, velocityChange: -4,
    });
  });

  it("slows negative motion under positive acceleration until it stops", () => {
    expect(acceleratedMotionAt(3, 2)).toMatchObject({ position: -8, velocity: -2, velocityChange: 4 });
    expect(acceleratedMotionAt(3, 3)).toMatchObject({ position: -9, velocity: 0, velocityChange: 6 });
  });

  it("has zero acceleration area when velocity is constant", () => {
    expect(acceleratedMotionAt(4, 2.5)).toEqual({
      position: 5, velocity: 2, acceleration: 0, velocityChange: 0,
    });
  });
});
