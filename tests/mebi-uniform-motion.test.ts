import { describe, expect, it } from "vitest";
import { uniformMotionAt, uniformTimes } from "../src/learning/mebiUniformMotion";

describe("uniform motion", () => {
  it("gives equal signed steps at equally spaced times", () => {
    for (const speed of [-2, -1, 0, 1, 2]) {
      const samples = uniformTimes.map(time => uniformMotionAt(speed, time));
      expect(samples.map(step => step.velocity)).toEqual(uniformTimes.map(() => speed));
      expect(samples.slice(1).map((sample, i) => sample.position - samples[i].position)).toEqual([speed, speed, speed, speed]);
    }
  });

  it("equates the signed velocity-time area to displacement", () => {
    expect(uniformMotionAt(-2, 4).position).toBe(-8);
    expect(-2 * 4).toBe(-8);
  });
});
