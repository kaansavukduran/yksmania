import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import PolynomialPressFigure from "../src/learning/PolynomialPressFigure";
import { expression, loadingOrder, pressReading } from "../src/learning/polynomialPress";

it("her sütunu ve derece düşüşünü değer vererek denetler", () => {
  for (const [i, added, degree, difference] of [
    [0, "3", 0, "4x² − 6x + 5"],
    [1, "2x + 3", 1, "4x² − 8x + 5"],
    [2, "0", null, "4x² − 6x + 8"],
  ] as const) {
    for (const subtract of [false, true]) {
      const row = pressReading(i, subtract);
      expect(row.degree).toBe(subtract ? 2 : degree);
      expect(row.result).toBe(subtract ? difference : added);
      const [a, b, c] = row.totals;
      for (const x of [-2, -1, 0, 1, 2]) {
        const p = 2*x*x - 3*x + 4;
        const q = (i === 1 ? 5 : 3)*x - (i === 2 ? 4 : 1) - 2*x*x;
        expect(a*x*x + b*x + c).toBe(subtract ? p-q : p+q);
      }
    }
  }
  expect(expression(pressReading(0, false).q, loadingOrder)).toBe("3x − 1 − 2x²");
  expect(pressReading(0, true).calculations).toEqual(["2x² − (−2x²) = 4x²", "−3x − 3x = −6x", "4 − (−1) = 5"]);
  expect(pressReading(2, false).explanation).toContain("tanımsız");
  expect(() => pressReading(3, true)).toThrow(RangeError);
});

it("tezgâhta yalnız P ile başlar, kağıtta iki işlemi de gösterir", () => {
  const markup = (reference: boolean) => renderToStaticMarkup(createElement(PolynomialPressFigure, { reference }));
  expect(markup(false).match(/data-term=/g)).toHaveLength(3);
  const paper = markup(true);
  expect(paper.match(/data-term=/g)).toHaveLength(18);
  expect(paper).toContain("P(x) + Q(x) = 3.");
  expect(paper).toContain("P(x) − Q(x) = 4x² − 6x + 5.");
  expect(paper).not.toMatch(/<button|<select|<input/);
});
