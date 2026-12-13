import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { ratioSizes, specialAngles, specialRatio } from "../src/learning/specialRatio";
import SpecialRatioFigure, { RatioSquare } from "../src/learning/SpecialRatioFigure";

it("her açıda üç boyu aynı çizim birimiyle ölçer, Pisagor ve sinüsü korur", () => {
  for (const angle of specialAngles) for (const k of ratioSizes) {
    const reading = specialRatio(angle, k);
    const html = renderToStaticMarkup(createElement(RatioSquare, { row: reading }));
    const length = (name: string) => {
      const tag = html.match(new RegExp('<line data-side="' + name + '"[^>]+>'))![0];
      const [x1, y1, x2, y2] = [...tag.matchAll(/[xy][12]="([\d.]+)"/g)].map(m => Number(m[1]));
      return Math.hypot(x1 - x2, y1 - y2) / 30;
    };
    const a = length("adjacent"), b = length("opposite"), c = length("hypotenuse");
    expect(Math.min(a, b)).toBeCloseTo(k, 10);
    expect(a*a + b*b).toBeCloseTo(c*c, 10);
    expect(b/c).toBeCloseTo(Math.sin(angle * Math.PI / 180), 10);
    expect(a).toBeCloseTo(reading.adjacent.length, 10);
    expect(b).toBeCloseTo(reading.opposite.length, 10);
    expect(c).toBeCloseTo(reading.hypotenuse.length, 10);
    expect(reading.ratio).toBe(angle === 30 ? "1/2" : angle === 45 ? "√2/2" : "√3/2");
  }
  for (const invalid of [1, 2.5, 5, NaN]) expect(() => specialRatio(45, invalid)).toThrow(RangeError);
});

it("çözümlü kağıtta aynı gönyenin iki açısını karşılaştırır", () => {
  const sheet = renderToStaticMarkup(createElement(SpecialRatioFigure, { reference: true }));
  expect(sheet).toContain("sin 60° = 4√3 ÷ 8 = √3/2");
  expect(sheet).toContain("sin 30° = 4 ÷ 8 = 1/2");
  expect(sheet).toContain("sin 45° = 4 ÷ (4√2) = √2/2");
  expect(sheet).not.toMatch(/<button|<input/);
});
