import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import {
  projectionFigure, projectionFigureTitle, rearrangementFigure, rearrangementFigureTitle,
} from "../src/learning/rightTriangleProof337";
import type { V } from "../src/learning/sectionFigures/figureKit";

const subtract = (a: V, b: V): V => [a[0] - b[0], a[1] - b[1]];
const dot = (a: V, b: V) => a[0] * b[0] + a[1] * b[1];
const area = (points: V[]) => Math.abs(points.reduce((sum, [x, y], index) => {
  const [nextX, nextY] = points[(index + 1) % points.length];
  return sum + x * nextY - y * nextX;
}, 0) / 2);

it("projects H onto the same axes and right-angle triangle at every slider value", () => {
  for (let b = 4; b <= 12; b++) {
    const frame = projectionFigure.draw(b, 0);
    const locations = Object.fromEntries(frame.els.flatMap((element) =>
      element.k === "pt" && element.label ? [[element.label, element.p]] : [])) as Record<string, V>;
    const { A, B, C, H } = locations;
    expect(A).toEqual([0, 0]);
    expect(B).toEqual([6, 0]);
    expect(C).toEqual([0, b]);
    expect(dot(subtract(C, B), subtract(H, A))).toBeCloseTo(0, 10);
    expect(H[0] / 6 + H[1] / b).toBeCloseTo(1, 10);
    expect(Math.hypot(...H) * Math.hypot(6, b)).toBeCloseTo(6 * b, 10);
    expect(frame.els.filter((element) => element.k === "seg" && element.dash)).toHaveLength(2);
  }
});

it("subtracts four congruent triangles and leaves a square for all nine side choices", () => {
  for (let b = 4; b <= 12; b++) {
    const polygons = (step: number) => rearrangementFigure.draw(b, step).els.flatMap((element) =>
      element.k === "poly" ? [element.ps] : []);
    expect(polygons(0)).toHaveLength(1);
    expect(polygons(1)).toHaveLength(5);
    const [outer, ...regions] = polygons(2);
    const inner = regions.pop()!;
    expect(regions).toHaveLength(4);
    for (const triangle of regions) expect(area(triangle)).toBe(3 * b);
    const sides = inner.map((vertex, i) => subtract(inner[(i + 1) % inner.length], vertex));
    for (const [index, side] of sides.entries()) {
      expect(dot(side, side)).toBe(36 + b * b);
      expect(dot(side, sides[(index + 1) % sides.length])).toBe(0);
    }
    expect(area(outer) - regions.reduce((sum, points) => sum + area(points), 0)).toBe(area(inner));
    expect(area(inner)).toBe(36 + b * b);
  }
});

it("shows both SVG models in the lesson and Kopya Kağıdı with the same worked projection", () => {
  const lesson = studyGuide("tyt-geo-dik-ucgen-031");
  const sheet = studyCheatSheet("topic-tyt-geo-dik-ucgen-031");
  for (const title of [projectionFigureTitle, rearrangementFigureTitle]) {
    expect(lesson?.sections.filter((section) => section.figureTitle === title)).toHaveLength(1);
    expect(sheet?.sections.filter((section) => section.figureTitle === title)).toHaveLength(1);
  }
  expect(sheet?.examples.find(({ title }) => title === "Dikme ayağının koordinatlarını ve yüksekliği ayır")).toMatchObject({
    answer: expect.stringContaining("H(3,84; 2,88), AH = 4,8 birim."),
    stepFigures: [undefined, projectionFigureTitle, undefined],
  });
});
