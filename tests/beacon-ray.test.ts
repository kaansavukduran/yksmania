import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import BeaconRayFigure from "../src/learning/BeaconRayFigure";
import { beacon, beaconRay, crossingQuestion, startPair } from "../src/learning/beaconRay";

const grid = Array.from({ length: 25 }, (_, i) => ({ x: i % 5, y: Math.floor(i / 5) }));
const distance = (p: typeof beacon, q: typeof beacon) => Math.hypot(p.x - q.x, p.y - q.y);
const near = (a: number, b: number) => Math.abs(a - b) < 1e-8;

it("agrees with independent triangle equality checks for 625 ordered pairs and three extents", () => {
  for (const A of grid) for (const B of grid) {
    const line = beaconRay(A, B, "line");
    const ray = beaconRay(A, B, "ray");
    const segment = beaconRay(A, B, "segment");
    const observed = [line.contains, ray.contains, segment.contains];
    if (A === B) {
      expect(observed).toEqual([null, null, null]);
      expect(ray.angle).toBeNull();
      continue;
    }
    const ab = distance(A, B), af = distance(A, beacon), bf = distance(B, beacon);
    const between = near(af + bf, ab);
    const beyondB = near(ab + bf, af);
    const behindA = near(af + ab, bf);
    expect(observed).toEqual([between || beyondB || behindA, between || beyondB, between]);
    expect(ray.start).toEqual(A);
    expect(ray.end).toEqual(line.end);
    expect(segment.end).toEqual(B);
    for (const p of [line.start, line.end]) {
      expect(Math.max(Math.abs(p.x - 2), Math.abs(p.y - 2))).toBeCloseTo(2.75);
    }
    expect(distance(line.start, A) + ab + distance(B, line.end)).toBeCloseTo(distance(line.start, line.end));
  }
});

it("reverses the ray and separates angle from length, including a missing direction", () => {
  const { A, B } = startPair;
  expect(beaconRay(A, B, "ray").angle).toBe(0);
  expect(beaconRay(B, A, "ray").angle).toBe(180);
  expect(beaconRay(A, { x: 0, y: 4 }, "ray")).toMatchObject({ ab: 2, angle: 90 });
  expect(beaconRay(A, { x: 0, y: 3 }, "ray")).toMatchObject({ ab: 1, angle: 90 });
  expect(beaconRay(beacon, B, "segment")).toMatchObject({ angle: null, contains: true });
  for (const x of [0.5, -1, 5, NaN]) expect(() => beaconRay({x,y:2}, B, "line")).toThrow(RangeError);
});

it("keeps the transfer hidden, and represents the two opposite readings in the worked views", () => {
  const lesson = renderToStaticMarkup(createElement(BeaconRayFigure));
  const sheet = renderToStaticMarkup(createElement(BeaconRayFigure, { reference: true }));
  for (const { why } of crossingQuestion.options) expect(lesson).not.toContain(why);
  expect(crossingQuestion.options[crossingQuestion.correct].text).toBe("K ve L");
  expect(sheet.match(/role="img"/g)).toHaveLength(2);
  expect(sheet).toContain("AB ışını F’yi içerir.");
  expect(sheet).toContain("AB ışını F’yi içermez.");
  expect(sheet).not.toMatch(/<button|<input/);
});
