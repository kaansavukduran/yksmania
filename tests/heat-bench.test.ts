import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import {
  IceChart,
  ThermalSwitchFigure,
  TwinIceFigure,
} from "../src/learning/HeatBenchFigure";
import {
  iceState,
  lastSecond,
  playbackSecond,
  switchStrip,
} from "../src/learning/heatBench";

it("43 saniyede iki örneğin katı-sıvı kütlelerini ve termometre noktasını enerji korunumu ile denetler", () => {
  for (let time = 0; time <= lastSecond; time++)
    for (const m of [10, 20] as const) {
      const s = iceState(m, time);
      expect(s.remaining + s.melted).toBe(m);
      expect(s.remaining).toBeGreaterThanOrEqual(0);
      expect(s.melted).toBeLessThanOrEqual(m);
      expect(s.temperature).toBeLessThan(100);
      expect(s.melted * 334 + s.melted * 4.18 * s.temperature).toBeCloseTo(
        167 * time,
        8,
      );
      expect(s.temperature > 0).toBe(time > 2 * m);
      const html = renderToStaticMarkup(createElement(IceChart, { time }));
      const mark = (html.match(/<circle[^>]+>/g) ?? [])[m === 20 ? 0 : 1];
      expect(mark).toContain(
        'cx="' +
          (52 + 6.3 * time) +
          '" cy="' +
          (158 - 1.16 * s.temperature) +
          '"',
      );
    }
  expect(iceState(10, 20).remaining).toBe(0);
  expect(iceState(20, 20).remaining).toBe(10);
  expect(iceState(20, 40).temperature).toBe(0);
  expect(() => iceState(10, 43)).toThrow(RangeError);
});
it("oynatma geçen zamana bağlı, kare hızından bağımsız ve bitişte sınırlı", () => {
  for (const hz of [30, 60, 120]) {
    for (let frame = 0; frame <= hz * 4; frame++) {
      const elapsed = (1000 * frame) / hz;
      expect(playbackSecond(10, elapsed)).toBe(10 + Math.floor(elapsed / 250));
    }
  }
  expect(playbackSecond(6, 2025)).toBe(14);
  expect(playbackSecond(15, 0)).toBe(15);
  expect(playbackSecond(40, 10000)).toBe(42);
});
it("çift metalde düz uç kontağa değer; sıcak katmanların ikisi de uzar ve üst dış yay daha uzundur", () => {
  const cold = switchStrip(false),
    hot = switchStrip(true);
  expect(cold.closed).toBe(true);
  expect(cold.topEnd).toEqual({ x: 202, y: 94 });
  expect(hot.closed).toBe(false);
  expect(hot.topEnd.x).toBeGreaterThan(190);
  expect(hot.topEnd.x).toBeLessThan(214);
  expect(hot.topEnd.y).toBeGreaterThan(126);
  expect(hot.upperLength).toBeGreaterThan(hot.lowerLength);
  expect(hot.lowerLength).toBeGreaterThan(cold.lowerLength);
  for (const [band, expected] of [
    [hot.top, hot.upperLength],
    [hot.bottom, hot.lowerLength],
  ] as const) {
    const pts = band.split(" ").map((s) => s.split(",").map(Number));
    const mid = pts
      .slice(0, 17)
      .map(([x, y], i) => [(x + pts[33 - i][0]) / 2, (y + pts[33 - i][1]) / 2]);
    const sum = mid
      .slice(1)
      .reduce(
        (acc, p, i) => acc + Math.hypot(p[0] - mid[i][0], p[1] - mid[i][1]),
        0,
      );
    expect(sum).toBeCloseTo(expected, 1);
  }
});
it("çözümlü kağıtlar otuzuncu saniyeyi ve açık kontak durumunu sabit sunar", () => {
  const ice = renderToStaticMarkup(
    createElement(TwinIceFigure, { reference: true }),
  );
  const metal = renderToStaticMarkup(
    createElement(ThermalSwitchFigure, { reference: true }),
  );
  expect(ice).toContain("30. saniyede 10 g örnekte buz kalmamış.");
  expect(ice).toContain("<td>5 g</td><td>15 g</td><td>0 °C</td>");
  expect(metal).toContain("Kontak açık · akım kesilir");
  expect(ice + metal).not.toMatch(/<input|<button/);
});
