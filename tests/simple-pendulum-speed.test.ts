import { describe, expect, it } from "vitest";
import { pendulumSpeedFigure, pendulumSpeedPositions } from "../src/learning/simplePendulumSpeed";

describe("ideal pendulum speed and height", () => {
  it("conserves energy at both turning points, an intermediate angle, and equilibrium", () => {
    const [left, middle, bottom, right] = pendulumSpeedPositions(24);
    expect(left.speed).toBe(0);
    expect(right).toEqual({ ...left, angle: 24 });
    expect(middle.height).toBeCloseTo(0.021852399, 8);
    expect(middle.speed).toBeCloseTo(1.136680633, 8);
    expect(bottom).toEqual({ angle: 0, height: 0, speed: Math.sqrt(20 * left.height) });
    expect(bottom.speed).toBeGreaterThan(middle.speed);
    for (const point of [left, middle, bottom, right]) {
      expect(10 * point.height + point.speed ** 2 / 2).toBeCloseTo(10 * left.height, 12);
    }
  });

  it("uses the same angle for the displayed value, bob position and energy", () => {
    const model = pendulumSpeedFigure.draw(25, 1);
    const bobString = model.els.filter((element) => element.k === "seg").find((element) => element.tone === "ink");
    expect(bobString?.b[0]).toBeCloseTo(-0.865758456, 7);
    expect(bobString?.b[1]).toBeCloseTo(-3.905184028, 7);
    expect(model.readout?.[0]).toContain("−12,5°");
    expect(model.els.find((element) => element.k === "poly")).toMatchObject({ open: true });
  });
});
