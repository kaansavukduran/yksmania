import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { it, expect } from "vitest";
import { rainReading } from "../src/learning/rainChart";
import RainChartFigure, { RainGraph } from "../src/learning/RainChartFigure";

it("dört günde ve iki yönde tüm tahminlerin gerçek sütun yüksekliğini ve tablosunu kontrol eder", () => {
  const actual = [20, 35, 25, 10];
  for (const read of [false,true]) for (let index = 0; index < 4; index++) {
    for (let steps = 0; steps <= 8; steps++) {
      const row = rainReading({ index, read, steps });
      const expected = [...actual];
      expected[index] = steps * 5;
      expect(row.day).toBe(2 * index + 2);
      expect(row.bars).toEqual(read ? actual : expected);
      expect(row.cells).toEqual(read ? expected : actual);
      expect(row.feedback.startsWith("Doğru.")).toBe(steps * 5 === actual[index]);
      const svg = renderToStaticMarkup(createElement(RainGraph, row));
      const columns = svg.split("data-day=").slice(1);
      expect(columns).toHaveLength(4);
      for (const [i, column] of columns.entries()) {
        const height = row.bars[i] * 5;
        expect(column).toContain('y="' + (232 - height) + '" width="36" height="' + height + '"');
      }
      expect(svg).toContain('<circle cx="' + (104 + 62 * index) + '" cy="' + (232 - row.bars[index] * 5) + '"');
    }
  }
});

it("kayıt veya aralık sınırı dışında nokta çizmez", () => {
  for (const [index, steps] of [[-1,3],[4,3],[1,-1],[2,9],[1.5,0],[0,3.5],[0,NaN]]) {
    expect(() => rainReading({ index, steps, read: false })).toThrow(RangeError);
  }
});

it("çözümlü kağıtta resim, açıklama ve tablo aynı kaydı gösterir", () => {
  const html = renderToStaticMarkup(createElement(RainChartFigure, { reference: true }));
  expect(html).toContain('<caption>Ölçüm defteri</caption>');
  expect(html).toContain('<th scope="row">6</th><td>25</td>');
  expect(html).toContain("6. gün 5 aralık");
  expect(html).toContain("6. gün 25 L kullandık.");
  expect(html).not.toMatch(/<button|<input/);
});
