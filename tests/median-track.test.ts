import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { waitingTimes } from "../src/learning/medianTrack";
import MedianTrackFigure, { WaitGraph } from "../src/learning/MedianTrackFigure";

it("31 konumda sıralama, toplam, uçlar ve iki işaretin konumu bağımsız formüllerle tutarlıdır", () => {
  for (let x = 0; x <= 30; x++) {
    const row = waitingTimes(x);
    const median = Math.min(Math.max(x, 8), 12);
    const mean = 8 + x / 5;
    expect(row.sum).toBe(40 + x);
    expect(row.mean).toBeCloseTo(mean, 8);
    expect(row.median).toBe(median);
    expect(row.range).toBe(Math.max(16, x) - Math.min(4, x));
    expect(row.rank).toBe(1 + [4,8,12,16].filter(n => n <= x).length);
    expect(row.sorted[row.rank - 1]).toBe(x);
    expect(row.sorted[2]).toBe(median);
    const svg = renderToStaticMarkup(createElement(WaitGraph, { row }));
    const [, cx, cy] = svg.match(/<circle cx="([\d.]+)" cy="([\d.]+)"/)!.map(Number);
    expect(cx).toBe(41 + x * 9);
    expect(cy).toBeCloseTo(184 - 22 * x / 5, 8);
    expect(svg).toContain('translate(' + cx + ' ' + (184 - 22 * (median-8)) + ')');
    expect(svg).toContain('points="41,184 113,184 149,96 311,96"');
  }
});

it("eş gözlemleri korur, kesirli ortalamayı yazar ve geçersiz süreyi reddeder", () => {
  for (const x of [4,8,12,16]) {
    const row = waitingTimes(x);
    expect(row.sorted.filter(n => n === x)).toHaveLength(2);
    expect(row.position).toContain("Eşit süreleri");
  }
  expect(waitingTimes(9).average).toBe("9,8");
  for (const x of [-1, 31, 12.5, Infinity, NaN]) expect(() => waitingTimes(x)).toThrow(RangeError);
});

it("kağıtta iki ölçü de 10, açıklık 12 dakikadır", () => {
  const html = renderToStaticMarkup(createElement(MedianTrackFigure, { reference: true }));
  expect(html).toContain("Ortalama 10, ortanca 10 dakika.");
  expect(html).toContain("<strong>12 dk</strong>");
  expect(html).not.toMatch(/<input|<button/);
});
