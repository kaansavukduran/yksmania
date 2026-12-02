import { expect, it } from "vitest";
import { barPressureSourceFigure, pressureSurfaceForces, ropeForceSourceFigure, ropeForceSourceStates } from "../src/learning/buoyancySourceForceExamples";

it("matches the direction and balance of each rope teaching state", () => {
  const expected = [0, 0, 7, 0];
  for (const [index, item] of ropeForceSourceStates.entries()) {
    expect(item.buoyancy + item.signedTension - item.weight).toBe(expected[index]);
    expect(item.litres * 10).toBe(item.buoyancy);
    const arrows = ropeForceSourceFigure.draw(0, index).els.filter((item) => item.k === "vec");
    const differences = arrows.map(({ a, b }) => b[1] - a[1]);
    expect(differences[0]).toBeCloseTo(-item.weight * 0.08, 10);
    expect(differences[1]).toBeCloseTo(item.buoyancy * 0.08, 10);
    if (item.signedTension) expect(differences[2]).toBeCloseTo(item.signedTension * 0.08, 10);
    else expect(differences).toHaveLength(2);
  }
});

it("uses both actual face depths for pressure and preserves the net force", () => {
  for (const upper of [2, 3, 4, 5]) {
    const value = pressureSurfaceForces(upper);
    expect(value.topPressure).toBe(upper * 1000);
    expect(value.bottomPressure).toBe((upper + 3) * 1000);
    expect(value.net).toBeCloseTo(30, 10);
    const frame = barPressureSourceFigure.draw(upper, 0);
    const [top, bottom] = frame.els.filter((item) => item.k === "vec");
    expect(top.a[1] - bottom.a[1]).toBeCloseTo(3 * 0.85, 10);
    expect(top.b[1] - top.a[1]).toBeCloseTo(-value.topForce * 0.028, 10);
    expect(bottom.b[1] - bottom.a[1]).toBeCloseTo(value.bottomForce * 0.028, 10);
  }
});
