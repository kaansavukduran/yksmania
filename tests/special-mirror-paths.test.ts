import { describe, expect, it } from "vitest";
import { calculateSpecialMirrorPath, specialMirrorPaths } from "../src/learning/mebiSpecialMirrorPaths";

const paths = specialMirrorPaths.map(calculateSpecialMirrorPath);

describe("reflection at the true spherical mirror surface", () => {
  it("keeps every impact on the sphere and every reflection symmetric about its normal", () => {
    for (const { impact, centerAt, normal, incoming, outgoing } of paths) {
      expect(Math.hypot(impact.x - centerAt, impact.y)).toBeCloseTo(10, 10);
      expect(incoming.x * normal.x + incoming.y * normal.y).toBeCloseTo(
        -(outgoing.x * normal.x + outgoing.y * normal.y), 10,
      );
      expect(incoming.y * normal.x - incoming.x * normal.y).toBeCloseTo(
        outgoing.y * normal.x - outgoing.x * normal.y, 10,
      );
      expect(outgoing.x).toBeLessThan(0);
    }
  });

  it("returns the focal rays parallel and central rays directly back", () => {
    for (const index of [1, 7]) {
      expect(paths[index].outgoing).toMatchObject({ x: expect.closeTo(-1), y: expect.closeTo(0) });
      expect(paths[index].axisAt).toBeNull();
    }
    for (const index of [2, 8]) {
      const { outgoing, incoming, angle } = paths[index];
      expect(outgoing).toMatchObject({ x: expect.closeTo(-incoming.x), y: expect.closeTo(-incoming.y) });
      expect(angle).toBeCloseTo(0, 5);
    }
  });

  it("locates the real and virtual crossings and uses 45° at the vertex", () => {
    expect(paths[0].axisAt).toBeCloseTo(-4.97481, 5);
    expect(paths[3].angle).toBeCloseTo(45, 12);
    expect(paths[4].axisAt).toBeCloseTo(-13.28903, 5);
    expect(paths[5].axisAt).toBeCloseTo(4.09261, 5);
    expect(paths[6].axisAt).toBeCloseTo(4.97481, 5);
    expect(paths[9].axisAt).toBeCloseTo(8.56313, 5);
  });
});
