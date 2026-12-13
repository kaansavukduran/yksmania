import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { carbonatePairs } from "../src/learning/carbonatePairs";
import CarbonatePairsFigure, { CarbonateSlots } from "../src/learning/CarbonatePairsFigure";

it("81 başlangıçta katsayılar, kalanlar, kütle ve dolu sütunlar birlikte doğrulanır", () => {
  for (let a = 0; a <= 4; a += .5) for (let b = 0; b <= 8; b++) {
    const row = carbonatePairs(a,b);
    const extent = Math.min(a,b/2);
    expect(row.product).toBe(extent);
    expect(row.chalkLeft+extent).toBe(a);
    expect(row.acidLeft+2*extent).toBe(b);
    expect(row.gasGrams).toBe(44*extent);
    const finalMass = row.chalkLeft*100 + row.acidLeft*36.5 + extent*(111+18) + row.gasGrams;
    expect(finalMass).toBe(a*100+b*36.5);
    const start = renderToStaticMarkup(createElement(CarbonateSlots, {row,final:false}));
    const end = renderToStaticMarkup(createElement(CarbonateSlots, {row,final:true}));
    expect(start.match(/data-chalk="stock"/g) ?? []).toHaveLength(2*a);
    expect(start.match(/data-acid="stock"/g) ?? []).toHaveLength(2*b);
    expect(start).not.toContain("data-gas");
    expect(end.match(/data-chalk="stock"/g) ?? []).toHaveLength(2*row.chalkLeft);
    expect(end.match(/data-acid="stock"/g) ?? []).toHaveLength(2*row.acidLeft);
    expect(end.match(/data-gas=/g) ?? []).toHaveLength(2*extent);
  }
});

it("sıfır, eşit oran ve her iki sınırlayıcı seçeneği ayrılır", () => {
  expect(carbonatePairs(0,0).result).toContain("İki giren de yok");
  expect(carbonatePairs(0,1).result).toContain("CaCO₃ yok");
  expect(carbonatePairs(1,0).result).toContain("HCl yok");
  expect(carbonatePairs(2,4).result).toContain("Tam oran");
  expect(carbonatePairs(2,6).result).toContain("CaCO₃ sınırlayıcı");
  expect(carbonatePairs(3,5).result).toContain("HCl sınırlayıcı");
  for (const [a,b] of [[-1,0],[2,9],[.25,1],[1,.5],[5,1],[NaN,0]]) expect(() => carbonatePairs(a,b)).toThrow(RangeError);
});

it("Kopya Kağıdı beş gaz simgesi ve yarım mol artan karbonat gösterir", () => {
  const html = renderToStaticMarkup(createElement(CarbonatePairsFigure, {reference:true}));
  expect(html.match(/data-gas=/g)).toHaveLength(5);
  expect(html).toContain("Kalan CaCO₃ 0,5 mol");
  expect(html).toContain("110 g");
  expect(html).not.toMatch(/<input|<button/);
});
