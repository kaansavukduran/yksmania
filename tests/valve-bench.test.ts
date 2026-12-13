import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { forge012MathGuides } from "../src/learning/forge012Math";
import { tankAt, tankRatesTitle, wallAt, wallRatesTitle } from "../src/learning/valveBench";
import { TankRatesFigure, WallRatesFigure } from "../src/learning/ValveBenchFigure";

it("tracks every valve combination minute by minute, including true outflow after emptying", () => {
  const toggles = [false, true];
  for (const a of toggles) for (const b of toggles) for (const c of toggles) {
    let stored = 60, spilled = 0, discharged = 0;
    let full: number | null = null, empty: number | null = null;
    for (let minute = 0; minute <= 36; minute++) {
      const m = tankAt({ a, b, c }, minute);
      expect([m.volume, m.overflow, m.removed]).toEqual([stored, spilled, discharged]);
      if (stored === 120) full ??= minute;
      if (stored === 0) empty ??= minute;
      stored += (a ? 6 : 0) + (b ? 4 : 0);
      const actual = c ? Math.min(6, stored) : 0;
      discharged += actual;
      stored -= actual;
      spilled += Math.max(0, stored - 120);
      stored = Math.min(120, stored);
    }
    expect(tankAt({ a, b, c }, 0)).toMatchObject({ fillTime: full, emptyTime: empty });
  }
});

it("distinguishes positive, balanced, negative and stationary rates", () => {
  const all = { a: true, b: true, c: true };
  expect(tankAt(all, 16)).toMatchObject({ net: 4, fillTime: 15, volume: 120, overflow: 4 });
  expect(tankAt({ ...all, b: false }, 16)).toMatchObject({ net: 0, fillTime: null, volume: 60, removed: 96 });
  expect(tankAt({ ...all, a: false }, 36)).toMatchObject({ net: -2, fillTime: null, emptyTime: 30, volume: 0, removed: 204 });
  expect(tankAt({ a: false, b: false, c: false }, 16)).toMatchObject({ net: 0, removed: 0, volume: 60 });
  expect(() => tankAt(all, -1)).toThrow(RangeError);
  expect(() => tankAt(all, NaN)).toThrow(RangeError);
});

it("conserves all 36 square metres on every 12-minute step and stops both workers on completion", () => {
  for (const a of [false, true]) for (const b of [false, true]) {
    for (let tick = 0; tick <= 90; tick++) {
      const job = wallAt({ a, b }, tick);
      const ticks = a ? (b ? 36 : 60) : b ? 90 : null;
      expect(job.end).toBe(ticks);
      const painted = Math.min(36, 36 * tick * (Number(a) / 60 + Number(b) / 90));
      expect(job.leftArea + job.rightArea).toBeCloseTo(painted, 10);
      expect(job.area).toBeCloseTo(painted, 10);
    }
  }
  expect(wallAt({ a: true, b: true }, 37)).toMatchObject({ leftArea: 21.6, rightArea: 14.4, area: 36 });
  expect(() => wallAt({ a: true, b: false }, 1.5)).toThrow(RangeError);
});

it("attaches to unique lesson titles and prints worked comparisons without controls", () => {
  for (const [id, title, View] of [
    ["isci-problemleri", wallRatesTitle, WallRatesFigure],
    ["havuz-problemleri", tankRatesTitle, TankRatesFigure],
  ] as const) {
    const guide = forge012MathGuides.find(g => g.id === id)!;
    expect(guide.sections.filter(s => s.title === title)).toHaveLength(1);
    const html = renderToStaticMarkup(createElement(View, { reference: true }));
    expect(html.match(/role="img"/g)).toHaveLength(2);
    expect(html).not.toMatch(/<input|<button|NaN|Infinity/);
  }
});
