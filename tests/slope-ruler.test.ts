import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import SlopeRulerFigure, { SlopePlot } from "../src/learning/SlopeRulerFigure";
import { slopeRuler, slopeStart } from "../src/learning/slopeRuler";

it("49 × 49 konumda eğim yönünü, uzaklığı, düşey ve çakışık noktaları ayırır", () => {
  const points = Array.from({ length: 49 }, (_, i) => ({ x: i%7-3, y: Math.floor(i/7)-3 }));
  for (const A of points) for (const B of points) {
    const row = slopeRuler({ A, B });
    const dx = B.x - A.x, dy = B.y - A.y;
    expect(row.distance).toBeCloseTo(Math.hypot(dx, dy), 12);
    expect(row.triangle).toBe(Boolean(dx && dy));
    if (!dx) {
      expect(row.slope).toBeNull();
      expect(row.incline).toContain(dy ? "eğim tanımsız" : "çakışıyor");
      continue;
    }
    const [p, q = 1] = row.slope!.replace("−", "-").split("/").map(Number);
    expect(p/q).toBeCloseTo(dy/dx, 12);
    expect(row.incline).toContain(!dy ? "Yatay" : dx*dy > 0 ? "yükselir" : "alçalır");
  }
  expect(slopeRuler({ A: { x: 2, y: 1 }, B: { x: -2, y: 3 } }).slope).toBe("−1/2");
  for (const x of [Infinity, NaN, 3.2, 4, -4]) expect(() => slopeRuler({ ...slopeStart, A: { x, y: 0 } })).toThrow(RangeError);
});

it("çizimde dik kenarlar ölçeği korur, üçgen oluşmadığında kaybolur", () => {
  for (const B of [slopeStart.B, { x: -3, y: 3 }, { x: 0, y: 2 }, { x: -2, y: 3 }, slopeStart.A]) {
    const row = slopeRuler({ A: slopeStart.A, B });
    const html = renderToStaticMarkup(createElement(SlopePlot, { row }));
    const lengths = [...html.matchAll(/<line data-(?:leg|segment)="[^"]+"[^>]+>/g)].map(([tag]) => {
      const [x1, y1, x2, y2] = [...tag.matchAll(/[xy][12]="([\d.]+)"/g)].map(m => Number(m[1]));
      return Math.hypot(x2-x1, y2-y1)/42;
    });
    expect(lengths).toHaveLength(row.triangle ? 3 : row.distance ? 1 : 0);
    if (row.triangle) expect(lengths.slice(0, 2)).toEqual([Math.abs(row.dx), Math.abs(row.dy)]);
    if (row.distance) expect(lengths.at(-1)).toBeCloseTo(row.distance, 10);
    expect(html.includes('data-line="AB"')).toBe(Boolean(row.distance));
    expect(html).not.toMatch(/NaN|Infinity/);
  }
});

it("kağıtta çözülmüş harita, derste iki koordinat kontrolü vardır", () => {
  const render = (reference: boolean) => renderToStaticMarkup(createElement(SlopeRulerFigure, { reference }));
  expect(render(false).match(/type="range"/g)).toHaveLength(2);
  const paper = render(true);
  expect(paper).toContain("√(4² + 3²) = √25 = 5 km");
  expect(paper).toContain("−3 ÷ 4 = −3/4");
  expect(paper).not.toMatch(/<button|<input/);
});
