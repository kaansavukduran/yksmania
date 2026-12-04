import { expect, it } from "vitest";
import { glassSphereRay } from "../src/learning/mebiGlassSphere";

it("reaches both spherical surfaces and satisfies Snell's law at each crossing", () => {
  for (let d = 0; d <= 6; d++) {
    const { entry, exit, inside, after, entryAngle, glassAngle, exitAngle } = glassSphereRay(d);
    const sine = (value: number) => Math.sin(value * Math.PI / 180);
    expect(Math.hypot(entry.x, entry.y)).toBeCloseTo(10, 11);
    expect(Math.hypot(exit.x, exit.y)).toBeCloseTo(10, 11);
    expect(Math.hypot(inside.x, inside.y)).toBeCloseTo(1, 11);
    expect(Math.hypot(after.x, after.y)).toBeCloseTo(1, 11);
    expect(sine(entryAngle)).toBeCloseTo(1.5 * sine(glassAngle), 8);
    expect(0.15 * (exit.x * inside.y - exit.y * inside.x)).toBeCloseTo(-sine(exitAngle), 8);
    expect(exitAngle).toBeCloseTo(entryAngle, 8);
  }
  expect(glassSphereRay(0).after).toEqual({ x: 1, y: 0 });
  expect(glassSphereRay(6)).toMatchObject({
    entryAngle: expect.closeTo(36.8698976, 6),
    glassAngle: expect.closeTo(23.5781785, 6),
    exitAngle: expect.closeTo(36.8698976, 6),
  });
});
