import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import CornerFanFigure from "../src/learning/CornerFanFigure";
import { cornerFan, fanShapes, panelQuestion } from "../src/learning/cornerFan";

function signedArea(points: { x: number; y: number }[]) {
  return points.reduce((sum, p, i) => {
    const q = points[(i + 1) % points.length];
    return sum + p.x * q.y - q.x * p.y;
  }, 0) / 2;
}

it("covers all 46 partial drawings, counting only true three-sided regions", () => {
  let count = 0;
  for (const { n } of fanShapes) for (let mask = 0; mask < 2 ** (n - 3); mask++) {
    const cuts = Array.from({ length: n - 3 }, (_, i) => i + 2).filter((_, i) => mask & (1 << i));
    const model = cornerFan(n, [...cuts].reverse());
    const spokes = new Set([1, n - 1, ...cuts]);
    const adjacent = [...spokes].filter(i => spokes.has(i + 1));
    expect(model.triangles).toBe(adjacent.length);
    expect(model.regions).toHaveLength(cuts.length + 1);
    expect(model.regions.every(r => signedArea(r.points) > 0)).toBe(true);
    expect(model.regions.reduce((sum, r) => sum + signedArea(r.points), 0)).toBeCloseTo(signedArea(model.vertices));
    expect(model.complete).toBe(cuts.length === n - 3);
    if (model.complete) {
      expect(model.triangles).toBe(n - 2);
      expect(model.result).toContain((n - 2) * 180 + "°");
      expect(model.result).toContain((180 - 360 / n) + "°");
    }
    count++;
  }
  expect(count).toBe(46);
});

it("distinguishes two quadrilaterals from two triangles and rejects neighboring vertices", () => {
  expect(cornerFan(6, [3]).regions.map(r => r.label)).toEqual(["ABCD", "ADEF"]);
  expect(cornerFan(6, [3]).triangles).toBe(0);
  expect(cornerFan(6, [2, 4]).triangles).toBe(2);
  expect(cornerFan(6, [2, 3, 4]).triangles).toBe(4);
  for (const i of [0, 1, 5, 6, 2.5]) expect(() => cornerFan(6, [i])).toThrow(RangeError);
});

it("checks the decagon independently by the exterior turn and conceals feedback", () => {
  const answers = panelQuestion.options.map(o => parseInt(o.text, 10) === 180 - 360 / 10);
  expect(answers).toEqual(panelQuestion.options.map((_, i) => i === panelQuestion.correct));
  const lesson = renderToStaticMarkup(createElement(CornerFanFigure));
  for (const { why } of panelQuestion.options) expect(lesson).not.toContain(why);
});

it("prints a partial drawing and a complete drawing without controls", () => {
  const sheet = renderToStaticMarkup(createElement(CornerFanFigure, { reference: true }));
  expect(sheet.match(/role="img"/g)).toHaveLength(2);
  expect(sheet.match(/data-triangle=/g)).toHaveLength(4);
  expect(sheet).toContain("1 köşegen · 2 bölge · 0 üçgen");
  expect(sheet).toContain("3 köşegen · 4 bölge · 4 üçgen");
  expect(sheet).toContain("720° ÷ 6 = 120°");
  expect(sheet).not.toMatch(/<button|<input/);
});
