import { expect, it } from "vitest";
import { carOffset, eyeDistance, roadDistance, roadMirrorBorder } from "../src/learning/mebiTrafficMirror";

it("finds the flat mirror's limit by similar triangles", () => {
  const upper = roadMirrorBorder(1, null);
  expect(upper.mirror).toEqual([0, 1]);
  expect(upper.limit).toBe(1 + roadDistance / eyeDistance);
  expect(roadMirrorBorder(-1, null).limit).toBe(-upper.limit);
});

it.each([6, 8, 10, 12, 14])("reflects both edge rays at equal angles for radius %s", radius => {
  const first = roadMirrorBorder(1, radius);
  const last = roadMirrorBorder(-1, radius);
  expect(first.limit).toBeCloseTo(-last.limit, 12);
  const [x, y] = first.mirror;
  const [nx, ny] = first.normal;
  const dx = -eyeDistance - x;
  const dy = -y;
  const rx = -roadDistance - x;
  const ry = first.limit - y;
  const incidence = (dx * nx + dy * ny) / Math.hypot(dx, dy);
  const reflection = (rx * nx + ry * ny) / Math.hypot(rx, ry);
  expect(incidence).toBeCloseTo(reflection, 12);
  expect(Math.hypot(x - radius, y)).toBeCloseTo(radius, 12);
  expect(first.limit).toBeGreaterThan(roadMirrorBorder(1, null).limit);
});

it("keeps the roadmap width fixed while the car crosses the visibility boundary", () => {
  expect(roadMirrorBorder(1, 8).limit).toBeCloseTo(4.249366, 5);
  expect(roadMirrorBorder(1, 8).limit).toBeGreaterThan(carOffset);
  expect(roadMirrorBorder(1, 14).limit).toBeLessThan(carOffset);
});
