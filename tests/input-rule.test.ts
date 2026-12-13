import { it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { createElement } from "react";
import { readRule } from "../src/learning/inputRule";
import { InputRuleFigure, FactorRuleFigure, RuleGraph } from "../src/learning/InputRuleFigure";

it("kural, çizgi, işaret ve tablodaki on eşleme aynı girdileri kullanır", () => {
  for (const square of [false, true]) {
    for (let x = -2; x <= 2; x++) {
      const row = readRule(x, square);
      const expected = square ? [3, 0, -1, 0, 3][x+2] : [-3, -1, 1, 3, 5][x+2];
      expect(row.y).toBe(expected);
      expect(row.points[x + 2]).toEqual({ input: x, output: row.y });
      const svg = renderToStaticMarkup(createElement(RuleGraph, { row }));
      expect(svg).toContain('cx="' + (170 + 65 * x) + '" cy="' + (182 - 28 * expected) + '" r="8"');
      const [, a, b, c] = svg.match(/M40 ([\d.]+) Q170 ([\d.]+) 300 ([\d.]+)/)!.map(Number);
      for (let i = 0; i <= 16; i++) {
        const t = i / 16, value = 4*t - 2;
        const y = a*(1-t)**2 + 2*b*t*(1-t) + c*t*t;
        expect((182 - y) / 28).toBeCloseTo(square ? value**2 - 1 : 2*value + 1, 10);
      }
    }
  }
});

it("iki ayrı kökü ve negatif sayının karesini doğru açıklar", () => {
  expect(readRule(-1, true).reason).toContain("x + 1 sıfır");
  expect(readRule(1, true).reason).toContain("x − 1 sıfır");
  expect(readRule(-2, true).calculation).toBe("(−2)² − 1 = (−3) × (−1)");
  for (const x of [-3, 2.1, NaN, Infinity]) expect(() => readRule(x, false)).toThrow(RangeError);
});

it("iki çözümlü görünümde de işaretli tablo satırı ile okunan nokta eşleşir", () => {
  for (const [Figure, output] of [[InputRuleFigure, "−1"], [FactorRuleFigure, "0"]] as const) {
    const html = renderToStaticMarkup(createElement(Figure, { reference: true }));
    expect(html).toContain('<tr aria-current="true"><th scope="row">−1</th><td>' + output + '</td>');
    expect(html).toContain("(−1, " + output + ") noktasında");
    expect(html).not.toMatch(/<button|<input/);
  }
});
