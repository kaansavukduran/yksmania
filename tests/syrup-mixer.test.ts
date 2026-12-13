import { describe, it, expect } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { syrupOrder, weighSyrup } from "../src/learning/syrupMixer";
import { SyrupScale } from "../src/learning/SyrupScale";
import SyrupMixerFigure from "../src/learning/SyrupMixerFigure";

describe("Şurupların kütle dengesi", () => {
  it("81 tartımın her birinde şekeri, suyu ve cetveldeki konumu karşılaştırır", () => {
    const orders = [];
    for (let a = 0; a <= 200; a += 25) for (let b = 0; b <= 200; b += 25) {
      const row = weighSyrup({ a, b });
      const svg = renderToStaticMarkup(createElement(SyrupScale, { row }));
      const jars = svg.split('data-jar="').slice(1);
      expect(jars).toHaveLength(2);
      const masses = jars.map(jar => {
        const sugar = (jar.match(/data-gram="sugar"/g) ?? []).length * 5;
        const water = (jar.match(/data-gram="water"/g) ?? []).length * 5;
        return [sugar, water];
      });
      expect(masses).toEqual([[a / 5, a * 4 / 5], [b * 2 / 5, b * 3 / 5]]);
      expect(row.water + row.sugar).toBe(a + b);
      expect(row.sugar).toBe((20 * a + 40 * b) / 100);
      if (!a && !b) {
        expect(row.percent).toBeNull();
        expect(svg).not.toMatch(/data-reading|NaN|Infinity/);
        continue;
      }
      const expected = 20 + 20 * b / (a + b);
      expect(row.percent).toBeCloseTo(expected, 10);
      const marker = svg.match(/translate\(([\d.]+) 281\)" data-reading=/);
      expect(Number(marker?.[1])).toBeCloseTo(34 + 272 * b / (a + b), 10);
      expect(row.result.includes("≈")).toBe((2000 * b) % (a+b) !== 0);
      if (row.order.startsWith("Tarif tuttu")) orders.push({ a, b });
    }
    expect(orders).toEqual([{ a: 150, b: 50 }]);
  });

  it("yüzdeyi kütleden ayırır ve yalnız sonuç satırını yuvarlar", () => {
    expect(weighSyrup({ a: 25, b: 50 }).result).toBe("25/75 ≈ %33,33");
    expect(weighSyrup({ a: 75, b: 25 })).toMatchObject({ percent: 25, sugar: 25 });
    expect(weighSyrup(syrupOrder)).toMatchObject({ percent: 25, sugar: 50 });
    expect(weighSyrup({ a: 50, b: 150 })).toMatchObject({ percent: 35, sugar: 70 });
    for (const x of [-25, 0.1, 26, 225, Infinity, NaN]) {
      expect(() => weighSyrup({ a: x, b: 100 })).toThrow(RangeError);
      expect(() => weighSyrup({ a: 100, b: x })).toThrow(RangeError);
    }
  });

  it("çözümlü görünümde tarifi sabit gösterir", () => {
    const html = renderToStaticMarkup(createElement(SyrupMixerFigure, { reference: true }));
    expect(html).toContain("Tarif tuttu.");
    expect(html).toContain('data-reading="25"');
    expect(html.match(/data-gram="sugar"/g)).toHaveLength(10);
    expect(html.match(/data-gram="water"/g)).toHaveLength(30);
    expect(html).not.toMatch(/<input|<button/);
  });
});
