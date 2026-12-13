import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { boreNames, wickPair } from "../src/learning/wickPair";
import WickPairFigure, { WickSketch } from "../src/learning/WickPairFigure";

it("aynı su ve temiz camda sağ boru genişledikçe denge yüksekliği düşer", () => {
  let last = Infinity;
  for (const i of boreNames.keys()) {
    const { left, right, result } = wickPair(i);
    expect(left.radius).toBe(.5);
    expect(left.heightMm).toBeCloseTo(28.8);
    expect(right.heightMm).toBeLessThan(last);
    expect(right.heightMm * right.radius).toBeCloseTo(14.4);
    expect(result).toBe(i < 2 ? "Sağdaki su daha yüksekte." : i === 2 ? "Su düzeyleri eşit." : "Soldaki su daha yüksekte.");
    last = right.heightMm;
  }
  for (const x of [-1, 1.5, NaN, 5]) expect(() => wickPair(x)).toThrow(RangeError);
});

it("kesit yarıçapı, yüzey noktası ve sol işaret aynı düzeneğe aittir", () => {
  for (const i of boreNames.keys()) {
    const row = wickPair(i);
    const svg = renderToStaticMarkup(createElement(WickSketch, { row, guide:true }));
    expect(svg).toContain('data-mark="left"');
    expect(svg).toContain(row.result);
    for (const [j, tube] of [row.left, row.right].entries()) {
      const y = 212-3.5*tube.heightMm;
      expect(y).toBeGreaterThan(27);
      expect(y).toBeLessThan(212);
      expect(svg).toContain(`cy="${y}" r="3.5" fill="#07334f" data-level="${j}"`);
      expect(svg).toContain(`cy="312" r="${41*tube.radius}"`);
      if (!j) expect(svg).toContain(`y1="${y}" y2="${y}"`);
    }
    expect(renderToStaticMarkup(createElement(WickSketch, { row, guide:false }))).not.toContain("data-mark");
  }
});

it("derste eş borularla başlanır, Kopya Kağıdı’nda sağ boru geniş ve çözüm sabit", () => {
  const lesson = renderToStaticMarkup(createElement(WickPairFigure, {}));
  expect(lesson).toContain("Su düzeyleri eşit.");
  const sheet = renderToStaticMarkup(createElement(WickPairFigure, { reference:true }));
  expect(sheet).toContain("Soldaki su daha yüksekte.");
  expect(sheet).not.toMatch(/<input|<button|mm|Jurin/);
});
