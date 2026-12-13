import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { it, expect } from "vitest";
import { centerPanels } from "../src/learning/centerPanels";
import CenterPanelsFigure, { CenterSketch } from "../src/learning/CenterPanelsFigure";

type Point = { x: number; y: number };
const dist = (p: Point,q: Point) => Math.hypot(p.x-q.x,p.y-q.y);
const cross = (p: Point,q: Point,m: Point) => (q.x-p.x)*(m.y-p.y) - (q.y-p.y)*(m.x-p.x);

it("42 üçgende dört merkez her yardımcı çizginin üzerinde ve çizim sınırlarında kalır", () => {
  for (let x = 2; x <= 8; x++) for (let y = 3; y <= 8; y++) {
    const { panels, vertices, type } = centerPanels({ x,y });
    const [G,I,O,H] = panels.map(p => p.center);
    const [A,B,C] = vertices;
    const m = dist(A,B)**2 + dist(A,C)**2;
    expect(type).toBe(Math.abs(m-100) < 1e-8 ? "Dik açılı" : m > 100 ? "Dar açılı" : "Geniş açılı");
    expect(G.x).toBeCloseTo((x+10)/3);
    expect(G.y).toBeCloseTo(y/3);
    expect(dist(A,O)).toBeCloseTo(dist(B,O));
    if (type === "Dik açılı") expect(dist(...panels[2].lines[0])).toBeGreaterThan(2);
    expect(dist(A,O)).toBeCloseTo(dist(C,O));
    expect(H.x).toBeCloseTo(x);
    expect(H.y).toBeCloseTo(x*(10-x)/y);
    for (const [i, p] of vertices.entries()) {
      const q = vertices[(i+1)%3];
      expect(Math.abs(cross(p,q,I)) / dist(p,q)).toBeCloseTo(I.y);
      for (const { lines, center } of panels) {
        const [start,end] = lines[i];
        expect(cross(start,end,center)).toBeCloseTo(0,8);
        expect(dist(start,center)+dist(center,end)).toBeCloseTo(dist(start,end),8);
        for (const point of [start,end,center]) {
          expect(22 + 20*point.x).toBeGreaterThan(10);
          expect(22 + 20*point.x).toBeLessThan(234);
          expect(186 - 20*point.y).toBeGreaterThan(10);
          expect(186 - 20*point.y).toBeLessThan(254);
        }
      }
    }
    for (const panel of panels) {
      const svg = renderToStaticMarkup(createElement(CenterSketch, { panel, vertices, show:true }));
      expect(svg.match(/data-guide=/g)).toHaveLength(3);
      expect(svg).not.toMatch(/NaN|Infinity/);
    }
  }
});

it("aynı tabanda dikliği, dışarı çıkmayı ve sınırları ayırır", () => {
  expect(centerPanels({ x:2,y:4 }).panels.map(p => p.where)).toEqual(["İçeride","İçeride","BC’nin ortasında","A köşesinde"]);
  expect(centerPanels({ x:5,y:3 }).panels.map(p => p.where)).toEqual(["İçeride","İçeride","Dışarıda","Dışarıda"]);
  for (const x of [1, 9, Infinity, NaN, 2.5]) expect(() => centerPanels({x,y:4})).toThrow(RangeError);
});

it("çözümlü görünümde dört yapı çizili ve sabittir", () => {
  const html = renderToStaticMarkup(createElement(CenterPanelsFigure, { reference:true }));
  expect(html.match(/data-guide=/g)).toHaveLength(12);
  expect(html).toContain("H = A");
  expect(html).not.toMatch(/<input|<button|center-grip/);
});
