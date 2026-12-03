import { expect, it } from "vitest";
import { originSecant, reflectionOnAxis } from "../src/learning/axisGeometry";
import { rayChoices, rayPairModel } from "../src/learning/rotatingRays";

it("intersects the fixed-distance circle with the axis at both valid images", () => {
  expect(reflectionOnAxis(3)).toEqual([5 - Math.sqrt(7), 5 + Math.sqrt(7)]);
  expect(reflectionOnAxis(4)).toEqual([5]);
  expect(reflectionOnAxis(5)).toEqual([]);
  for (let height = 1; height <= 4; height++) {
    for (const x of reflectionOnAxis(height)) {
      expect((x - 5) ** 2 + height ** 2).toBeCloseTo(16);
    }
  }
});

it("computes each line-circle intersection on both equations", () => {
  for (let quarter = -5; quarter <= 5; quarter++) {
    const slope = quarter / 4;
    const model = originSecant(slope);
    expect(model.points).toHaveLength(Math.abs(quarter) < 3 ? 2 : Math.abs(quarter) === 3 ? 1 : 0);
    expect(model.foot.y).toBeCloseTo(slope * model.foot.x);
    for (const { x, y } of model.points) {
      expect(y).toBeCloseTo(slope * x);
      expect((x - 10) ** 2 + y ** 2).toBeCloseTo(36);
    }
  }
});

it("distinguishes two perpendicular ray pairs from alternative angle steps", () => {
  expect(rayPairModel(15, 30, 0)).toMatchObject({ totalAngle: 90, isPerpendicular: true, clockwiseRayCount: 13 });
  expect(rayPairModel(15, 30, 1)).toMatchObject({ totalAngle: 270, isPerpendicular: true, clockwiseRayCount: 13 });
  for (const choice of rayChoices.slice(1)) {
    expect(rayPairModel(choice.clockwise, choice.counterclockwise, 0).isPerpendicular).toBe(false);
    expect(rayPairModel(choice.clockwise, choice.counterclockwise, 1).isPerpendicular).toBe(false);
  }
});
