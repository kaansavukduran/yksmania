import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import NeedleWalkFigure, { NeedleMap } from "../src/learning/NeedleWalkFigure";
import { needlePaths, needleStops, needleWalk } from "../src/learning/needleWalk";

it("iki yayda iğnenin N ucunu çizilmiş eğrinin yerel teğetiyle karşılaştırır", () => {
  expect(needleStops).toHaveLength(14);
  for (const row of needleStops) {
    const path = needlePaths.find(p => p.side === row.side && p.radius === 144)!;
    const points = path.points.split(" ").map(s => s.split(",").map(Number));
    const i = points.findIndex(([x, y]) => Math.hypot(row.x-x, row.y-y) < .01);
    expect(i).toBeGreaterThan(0);
    const tx = points[i+1][0] - points[i-1][0], ty = points[i+1][1] - points[i-1][1];
    const html = renderToStaticMarkup(createElement(NeedleMap, { row }));
    const [x, y] = html.match(/data-tip="N" points="([^ ]+)/)![1].split(",").map(Number);
    expect(Math.hypot(x,y)).toBeCloseTo(18, 10);
    expect((x*tx + y*ty)/(18*Math.hypot(tx,ty))).toBeGreaterThan(.9999);
    expect(Math.abs(row.x-190)).toBeGreaterThan(18+23);
    expect(Math.abs(row.x-190)+23).toBeLessThan(190);
    expect(Math.abs(row.y-100)+23).toBeLessThan(100);
  }
});

it("sağdan sola geçerken yalnız yatay bileşen ters döner", () => {
  for (let i = 1; i <= 7; i++) {
    const a = needleWalk("sağ", i), b = needleWalk("sol", i);
    expect(a.x+b.x).toBeCloseTo(380, 10);
    expect(a.y).toBe(b.y);
    expect(a.dx).toBeCloseTo(-b.dx, 10);
    expect(a.dy).toBeCloseTo(b.dy, 10);
    if (i === 4) expect([a.direction, b.direction]).toEqual(["tam aşağı", "tam aşağı"]);
  }
  expect(needleWalk("sağ", 1).direction).toBe("sağa ve yukarı");
  expect(needleWalk("sol", 7).direction).toBe("sağa ve yukarı");
  for (const station of [0, 8, 4.5, NaN]) expect(() => needleWalk("sağ", station)).toThrow(RangeError);
});

it("kağıtta iki pusulayı aynı hizada karşılaştırır", () => {
  const paper = renderToStaticMarkup(createElement(NeedleWalkFigure, { reference: true }));
  expect(paper.match(/data-tip="N" points="0,18/g)).toHaveLength(2);
  expect(paper).toContain("4. durak · sağ taraf");
  expect(paper).toContain("4. durak · sol taraf");
  expect(paper).not.toMatch(/<button|<input/);
});
