import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import GuyWireFigure, { Mast } from "../src/learning/GuyWireFigure";
import { guyWire, sideFeedback } from "../src/learning/guyWire";

it("ölçekle değişen uzunlukları çizimden ölçer ve iki açıdan dört oranı denetler", () => {
  for (const angle of ["A", "C"] as const) for (const k of [2, 3, 4]) {
    const row = guyWire(angle, k);
    const html = renderToStaticMarkup(createElement(Mast, { row, reveal: true }));
    const measure = (side: string) => {
      const tag = html.match(new RegExp('<line data-edge="' + side + '"[^>]+>'))![0];
      const [x1, y1, x2, y2] = [...tag.matchAll(/[xy][12]="([\d.]+)"/g)].map(m => Number(m[1]));
      return Math.hypot(x1 - x2, y1 - y2) / 15;
    };
    const ground = measure("AB"), height = measure("BC"), wire = measure("AC");
    expect([ground, height, wire]).toEqual([4*k, 3*k, 5*k]);
    expect(ground ** 2 + height ** 2).toBe(wire ** 2);
    const [opposite, adjacent] = angle === "A" ? [height, ground] : [ground, height];
    expect(measure(row.opposite)).toBe(opposite);
    expect(measure(row.adjacent)).toBe(adjacent);
    const theta = Math.atan2(opposite, adjacent);
    const expected = [Math.sin(theta), Math.cos(theta), Math.tan(theta), 1/Math.tan(theta)];
    row.ratios.forEach((ratio, i) => {
      for (const text of [ratio.value, ratio.reduced]) {
        const [a, b] = text.split("/").map(Number);
        expect(a/b).toBeCloseTo(expected[i], 10);
      }
    });
    expect(sideFeedback(row, "AC")).toContain("hipotenüs");
    expect(sideFeedback(row, row.adjacent)).toContain("komşu dik kenar");
  }
  for (const k of [1, 3.5, 5, NaN]) expect(() => guyWire("A", k)).toThrow(RangeError);
});

it("derste cevabı seçime kadar gizler, kağıtta aynı boyda iki açı verir", () => {
  const render = (reference: boolean) => renderToStaticMarkup(createElement(GuyWireFigure, { reference }));
  expect(render(false)).not.toContain("<table");
  const solved = render(true);
  expect(solved.match(/<table/g)).toHaveLength(2);
  expect(solved).toContain("BC karşı, AB komşu dik kenar.");
  expect(solved).toContain("AB karşı, BC komşu dik kenar.");
  expect(solved).not.toMatch(/<button|<input/);
});
