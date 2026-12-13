import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import ChalkRulerFigure from "../src/learning/ChalkRulerFigure";
import { chalkRuler, chalkSteps, chalkTip, chalkUnits, clipQuestion, rulerEnd } from "../src/learning/chalkRuler";

it("selects the nearest line on each grid, keeping every marker on a tick even after changing scales", () => {
  expect(chalkSteps.map(step => chalkRuler(step, chalkTip, "mm").reading)).toEqual([50, 45, 47]);
  for (const step of chalkSteps) {
    const { ticks } = chalkRuler(step, 0, "mm");
    expect(ticks).toHaveLength(rulerEnd / step + 1);
    const nearest = (mm: number) => Math.min(...ticks.map(t => Math.abs(t - mm)));
    for (let mm = 0; mm <= rulerEnd; mm++) {
      const model = chalkRuler(step, mm, "mm");
      expect(ticks).toContain(model.reading);
      expect(Math.abs(model.reading - mm)).toBe(nearest(mm));
      expect(model.correct).toBe(Math.abs(model.reading - chalkTip) === nearest(chalkTip));
      if (!model.correct) expect(model.feedback).toContain(model.reading < chalkTip ? "Sağa" : "Sola");
    }
  }
  for (const mm of [-1, 61, NaN, 4.7]) expect(() => chalkRuler(1, mm, "m")).toThrow(RangeError);
});

it("changes notation without moving the marker or introducing an extra observation", () => {
  for (const step of chalkSteps) for (const unit of chalkUnits) {
    const { ticks } = chalkRuler(step, 0, unit);
    for (const mm of ticks) {
      const model = chalkRuler(step, mm, unit);
      const factor = { mm: 1, cm: 10, m: 1000 }[unit];
      expect(model.reading).toBe(mm);
      expect(parseFloat(model.label.replace(",", ".")) * factor).toBeCloseTo(mm);
      expect(model.feedback).toBe(chalkRuler(step, mm, "mm").feedback);
    }
  }
  expect(chalkRuler(1, 47, "m").label).toBe("0,047 m");
});

it("keeps feedback private until checked and offers just one valid centimetre conversion", () => {
  const lesson = renderToStaticMarkup(createElement(ChalkRulerFigure));
  expect(lesson.match(/data-tick=/g)).toHaveLength(7);
  for (const [index, { text, why }] of clipQuestion.options.entries()) {
    expect(lesson).not.toContain(why);
    const cm = parseFloat(text.replace(",", ".")) * 100;
    expect(Math.abs(cm - 3.6) < 1e-8).toBe(index === clipQuestion.correct);
  }
  expect(lesson).not.toContain(chalkRuler(10, 30, "cm").feedback);
});

it("works through the coarse and fine readings on the sheet without interactive controls", () => {
  const sheet = renderToStaticMarkup(createElement(ChalkRulerFigure, { reference: true }));
  expect(sheet.match(/role="img"/g)).toHaveLength(2);
  expect(sheet.match(/data-tick=/g)).toHaveLength(68);
  expect(sheet).toContain("50 mm = 5 cm = 0,05 m");
  expect(sheet).toContain("47 mm = 4,7 cm = 0,047 m");
  expect(sheet).not.toMatch(/<button|<input/);
});
