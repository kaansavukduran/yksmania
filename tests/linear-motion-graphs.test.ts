import { expect, it } from "vitest";
import { linearMotionReading } from "../src/learning/linearMotionGraphs";

it("preserves the slope identities across the full sampled motion", () => {
  const first = linearMotionReading(0);
  for (let time = 0.5; time <= 4; time += 0.5) {
    const reading = linearMotionReading(time);
    expect((reading.position - first.position) / time).toBe(reading.steadySpeed);
    expect((reading.withAcceleration - first.withAcceleration) / time).toBe(reading.acceleration);
  }
  expect(linearMotionReading(3)).toEqual({
    position: 7,
    steadySpeed: 2,
    withAcceleration: 5.5,
    acceleration: 1.5,
  });
});
