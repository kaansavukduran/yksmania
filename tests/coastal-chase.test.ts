import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import CoastalChaseFigure from "../src/learning/CoastalChaseFigure";
import { coastalChase, minuteLimit, portQuestion } from "../src/learning/coastalChase";

it("matches all 63 schedules to an independent minute-by-minute walk along the road", () => {
  for (let bus = 0; bus <= 6; bus++) for (let bike = 0; bike <= 8; bike++) {
    let coachMetres = 0, bikeMetres = 3000;
    const crossings: number[] = [];
    for (let t = 0; t <= minuteLimit; t++) {
      const state = coastalChase(bus, bike, t);
      expect([state.coach.position, state.cyclist.position, state.gap])
        .toEqual([coachMetres / 1000, bikeMetres / 1000, (bikeMetres - coachMetres) / 1000]);
      if (coachMetres === bikeMetres) {
        crossings.push(t);
        expect(state.where).toBe(coachMetres / 1000);
      }
      if (t >= bus) coachMetres += 500;
      if (t >= bike) bikeMetres += 250;
    }
    expect(crossings).toEqual([coastalChase(bus, bike, 0).meeting]);
  }
});

it("distinguishes a horizontal segment, its endpoint and two rising segments", () => {
  expect(coastalChase(0, 8, 4).gap).toBe(1);
  expect(coastalChase(0, 8, 6)).toMatchObject({ meeting: 6, where: 3, cyclist: { phase: "bekliyor" } });
  expect(coastalChase(1, 7, 7)).toMatchObject({ meeting: 7, where: 3, cyclist: { phase: "şimdi kalkıyor" } });
  expect(coastalChase(3, 0, 18)).toMatchObject({ meeting: 18, where: 7.5, coach: { elapsed: 15 }, cyclist: { elapsed: 18 } });
  expect(coastalChase(6, 0, 24).gap).toBe(0);
  for (const bad of [-1, 0.5, 25, NaN]) expect(() => coastalChase(0, 0, bad)).toThrow(RangeError);
  expect(() => coastalChase(7, 0, 5)).toThrow(RangeError);
  expect(() => coastalChase(0, 9, 5)).toThrow(RangeError);
});

it("has one valid transfer answer and masks feedback until checked", () => {
  const matches = portQuestion.options.map(({ text }) => {
    const t = Number(text.slice(-2));
    return 600 * t === 2000 + 200 * Math.max(0, t - 2);
  });
  expect(matches).toEqual(portQuestion.options.map((_, i) => i === portQuestion.correct));
  const lesson = renderToStaticMarkup(createElement(CoastalChaseFigure));
  for (const { why } of portQuestion.options) expect(lesson).not.toContain(why);
  expect(lesson).not.toContain("Kesişim · 18 dk");
});

it("prints both worked charts and the invalid early solution without practice controls", () => {
  const sheet = renderToStaticMarkup(createElement(CoastalChaseFigure, { reference: true }));
  expect(sheet.match(/role="img"/g)).toHaveLength(2);
  expect(sheet).toContain("Kesişim · 18 dk, 7,5 km");
  expect(sheet).toContain("Kesişim · 6 dk, 3 km");
  expect(sheet).toContain("t = 4 bulursun");
  expect(sheet).not.toMatch(/<button|<input|minibüs/);
});
