import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import OverflowCatchFigure from "../src/learning/OverflowCatchFigure";
import { overflowCatch, probeQuestion } from "../src/learning/overflowCatch";

it("conserves water and balances forces on all 165 combinations of previous overflow and current depth", () => {
  for (let previous = 0; previous <= 1000; previous += 100) for (let cm = 0; cm <= 14; cm++) {
    const r = overflowCatch(cm, previous);
    expect(r.caught).toBeGreaterThanOrEqual(previous);
    expect(r.caught).toBe(Math.max(previous, 100 * Math.min(cm, 10)));
    expect(400 * r.drop + r.displaced).toBe(r.caught);
    expect(r.lower).toBe(cm);
    expect(r.upper).toBe(Math.max(0, cm - 10));
    expect(r.lower - r.upper).toBe(r.lift);
    expect(r.tension + r.lift).toBe(16);
    expect(r.tension).toBeGreaterThan(0);
  }
  for (const cm of [NaN, 1.2, -1, 15]) expect(() => overflowCatch(cm)).toThrow(RangeError);
  for (const ml of [-1, NaN, 1001]) expect(() => overflowCatch(5, ml)).toThrow(RangeError);
});

it("keeps collected water on withdrawal and handles another immersion without double counting", () => {
  let cup = 0;
  const readings = [0, 5, 10, 14, 5, 0, 5].map(depth => {
    const r = overflowCatch(depth, cup);
    cup = r.caught;
    return [cup, r.lift, r.tension, r.drop];
  });
  expect(readings).toEqual([[0, 0, 16, 0], [500, 5, 11, 0], [1000, 10, 6, 0], [1000, 10, 6, 0],
    [1000, 5, 11, 1.25], [1000, 0, 16, 2.5], [1000, 5, 11, 1.25]]);
});

it("withholds feedback and confirms the independent full-immersion comparison", () => {
  const lesson = renderToStaticMarkup(createElement(OverflowCatchFigure));
  for (const { why } of probeQuestion.options) expect(lesson).not.toContain(why);
  expect(overflowCatch(11).tension).toBe(overflowCatch(14).tension);
  expect(probeQuestion.options[probeQuestion.correct].text).toBe("Aynı kuvvet");
});

it("prints two different water levels with the same tension and no controls", () => {
  const sheet = renderToStaticMarkup(createElement(OverflowCatchFigure, { reference: true }));
  expect(sheet.match(/role="img"/g)).toHaveLength(2);
  expect(sheet.match(/>11 N<\/text>/g)).toHaveLength(2);
  expect(sheet).toContain('data-volume="500"');
  expect(sheet).toContain('data-volume="1000"');
  expect(sheet).toContain('data-surface="170"');
  expect(sheet).toContain('data-surface="180"');
  expect(sheet).not.toMatch(/<button|<input/);
});
