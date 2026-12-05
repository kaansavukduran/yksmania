import { expect, it } from "vitest";
import { cornerCriticalAngle, cornerIncidence, traceCornerReflector } from "../src/learning/mebiCornerReflector";

it.each([0.12, 0.14, 0.16, 0.18, 0.2, 0.22])("traces three orthogonal reflections from x=%s", x => {
  const { entry, hits, exit, direction } = traceCornerReflector(x);
  expect(entry.reduce((sum, value) => sum + value, 0)).toBeCloseTo(1, 12);
  expect(exit.reduce((sum, value) => sum + value, 0)).toBeCloseTo(1, 12);
  expect(cornerIncidence).toBeCloseTo(54.7356, 4);
  expect(cornerCriticalAngle).toBeCloseTo(41.8103, 4);
  expect(cornerIncidence).toBeGreaterThan(cornerCriticalAngle);
  expect(hits.map(hit => hit.surface)).toEqual(["X", "Y", "Z"]);
  const points = [entry, ...hits.map(hit => hit.point), exit];
  const directions = [[-1, -1, -1], ...hits.map(hit => hit.direction)];
  for (const [i, hit] of hits.entries()) {
    expect(hit.point[i]).toBeCloseTo(0, 12);
    expect(hit.point.every(coordinate => coordinate >= 0)).toBe(true);
    expect(hit.point.reduce((sum, coordinate) => sum + coordinate, 0)).toBeLessThan(1);
    expect(hit.direction.filter((value, axis) => value !== directions[i][axis])).toHaveLength(1);
  }
  for (const [i, start] of points.slice(0, -1).entries()) {
    const change = points[i + 1].map((coordinate, axis) => coordinate - start[axis]);
    const times = change.map((delta, axis) => delta / directions[i][axis]);
    expect(times[0]).toBeGreaterThan(0);
    expect(times[1]).toBeCloseTo(times[0], 12);
    expect(times[2]).toBeCloseTo(times[0], 12);
  }
  expect(direction).toEqual([1, 1, 1]);
  expect(exit).not.toEqual(entry);
});
