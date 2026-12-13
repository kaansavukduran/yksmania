import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import CrateHoistFigure from "../src/learning/CrateHoistFigure";
import { crateHoist, curtainQuestion, hoistTimes } from "../src/learning/crateHoist";

it("advances the same load at constant speed in all 19 frames and freezes each crossing independently", () => {
  let count = 0;
  for (const duration of hoistTimes) {
    const end = Math.max(4, duration);
    for (let t = 0; t <= end; t++) {
      const model = crateHoist(duration, t);
      for (const run of [model.a, model.b]) {
        const speed = 4 / run.seconds;
        expect(run.rise).toBe(Math.min(4, t * speed));
        expect(run.power).toBe(60 * speed);
        expect(run.work).toBe(run.power * Math.min(t, run.seconds));
        expect(run.work - 60 * run.rise).toBe(0);
        expect(run.done).toBe(t >= run.seconds);
      }
      expect(model.finished).toBe(t === end);
      count++;
    }
  }
  expect(count).toBe(19);
  for (const t of [NaN, -1, 0.5, 5]) expect(() => crateHoist(2, t)).toThrow(RangeError);
});

it("separates partial work from full work and reverses the power comparison", () => {
  const partial = crateHoist(2, 2);
  expect([partial.a.work, partial.b.work]).toEqual([120, 240]);
  expect(hoistTimes.map(s => {
    const model = crateHoist(s, Math.max(4, s));
    expect(model.a.work).toBe(240);
    expect(model.b.work).toBe(240);
    expect(model.comparison).toContain(s === 4 ? "Süreler eşit" : s < 4 ? "B denemesinde" : "A denemesinde");
    return model.b.power / model.a.power;
  })).toEqual([2, 1, 0.5]);
});

it("keeps the comparison closed during a crossing and verifies the independent curtain answer", () => {
  const lesson = renderToStaticMarkup(createElement(CrateHoistFigure));
  expect(lesson).not.toContain("İpin ortalama gücü");
  for (const [i, option] of curtainQuestion.options.entries()) {
    expect(lesson).not.toContain(option.why);
    expect(option.text === `${90 * 6} J ve ${90 * 6 / 3} W`).toBe(i === curtainQuestion.correct);
  }
});

it("draws equal work areas for two unequal durations on the worked sheet", () => {
  const sheet = renderToStaticMarkup(createElement(CrateHoistFigure, { reference: true }));
  const blocks = [...sheet.matchAll(/data-second="\d+" x="\d+" width="(\d+)" height="(\d+)"/g)];
  const areas = blocks.map(m => Number(m[1]) * Number(m[2]));
  expect(areas).toHaveLength(6);
  expect(areas.slice(0, 4).reduce((x, y) => x + y)).toBe(areas[4] + areas[5]);
  expect(sheet).toContain("A · 2 m · 120 J");
  expect(sheet).toContain("B · 4 m · 240 J");
  expect(sheet).toContain("240 J ÷ 4 s = 60 W");
  expect(sheet).toContain("240 J ÷ 2 s = 120 W");
  expect(sheet).not.toMatch(/<button|<input/);
});
