import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { forge011MathGuides } from "../src/learning/forge011Math";
import { forge012MathGuides } from "../src/learning/forge012Math";
import { priceRibbon, ribbonCases } from "../src/learning/priceRibbon";
import { RollbackFigure, SaleFloorFigure, YieldBaseFigure } from "../src/learning/PriceRibbonFigure";

it("recomputes all 658 possible price labels independently in integer kuruş", () => {
  let count = 0;
  for (const kind of ["restore", "profit", "yield"] as const) {
    const spec = ribbonCases[kind];
    for (const first of spec.firstRates) {
      for (let second = 0; second <= spec.limit; second++) {
        const { prices, target } = priceRibbon(kind, first, second);
        const base = { restore: 200, profit: 300, yield: 4000 }[kind];
        const middle = base * (100 + (kind === "restore" ? -first : first));
        const end = middle * (100 + (kind === "profit" ? -second : second)) / 100;
        expect(prices).toEqual([base, middle / 100, end / 100]);
        expect(target).toBe(kind === "restore" ? base : kind === "profit" ? 360 : 40 * (100 + first + second));
        expect(Math.max(...prices, target)).toBeLessThanOrEqual(spec.ceiling);
        count++;
      }
    }
  }
  expect(count).toBe(658);
});

it("distinguishes a zero base, the last allowed discount and two different second-year bases", () => {
  expect(priceRibbon("restore", 20, 20).prices).toEqual([200, 160, 192]);
  expect(priceRibbon("restore", 20, 25).prices).toEqual([200, 160, 200]);
  expect(priceRibbon("restore", 100, 100).verdict).toContain("sıfırlandı");
  expect(priceRibbon("profit", 50, 20).verdict).toContain("Tam sınırdasın");
  expect(priceRibbon("profit", 50, 21).prices).toEqual([300, 450, 355.5]);
  expect(priceRibbon("yield", 10, 15)).toMatchObject({ prices: [4000, 4400, 5060], target: 5000 });
  expect(priceRibbon("yield", 0, 15).verdict).toContain("aynı tutarı");
  expect(() => priceRibbon("yield", 20, 51)).toThrow(RangeError);
  expect(() => priceRibbon("profit", 20, 0)).toThrow(RangeError);
  expect(() => priceRibbon("restore", 20, NaN)).toThrow(RangeError);
});

it("binds to three existing guide sections and prints two distinct examples per sheet", () => {
  const guides = [...forge011MathGuides, ...forge012MathGuides];
  for (const [id, kind, View] of [
    ["yuzde-problemleri", "restore", RollbackFigure],
    ["kar-zarar-problemleri", "profit", SaleFloorFigure],
    ["faiz-problemleri", "yield", YieldBaseFigure],
  ] as const) {
    const guide = guides.find(g => g.id === id)!;
    expect(guide.sections.filter(s => s.title === ribbonCases[kind].title)).toHaveLength(1);
    const html = renderToStaticMarkup(createElement(View, { reference: true }));
    expect(html.match(/role="img"/g)).toHaveLength(2);
    expect(html.match(/data-amount=/g)).toHaveLength(6);
    expect(html).not.toMatch(/<input|<button|NaN|Infinity/);
  }
});
