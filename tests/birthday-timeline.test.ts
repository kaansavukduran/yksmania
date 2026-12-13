import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import BirthdayTimelineFigure from "../src/learning/BirthdayTimelineFigure";
import { birthdayView, otherBirthdays } from "../src/learning/birthdayTimeline";

it("advances both ages one month per tick, keeping the distance fixed while the sum grows", () => {
  for (let i = 0; i < 24; i++) {
    const { nil, umut, gap, wholeYearGap } = birthdayView(i);
    expect([nil.total, umut.total]).toEqual([190 + i, 136 + i]);
    expect(nil.total + umut.total).toBe(326 + 2 * i);
    expect(gap).toBe(54);
    if (wholeYearGap === 5) expect(birthdayView(i).subtraction).toContain(`${nil.years - 1} − ${umut.years} = 4 yıl`);
    expect(wholeYearGap).toBe(i % 12 >= 2 && i % 12 < 8 ? 5 : 4);
    expect(nil.birthday).toBe(i % 12 === 2);
    expect(umut.birthday).toBe(i % 12 === 8);
  }
  for (const bad of [-1, 24, 0.5, NaN]) expect(() => birthdayView(bad)).toThrow(RangeError);
});

it("exchanges one completed year for twelve months only when needed", () => {
  expect(birthdayView(1).subtraction).toContain("11 − 5 = 6 ay");
  expect(birthdayView(2).subtraction).toContain("16 yıl 0 ay = 15 yıl 12 ay");
  expect(birthdayView(7).subtraction).toContain("17 − 11 = 6 ay");
  expect(birthdayView(8).subtraction).toContain("6 − 0 = 6 ay");
  expect(birthdayView(14).subtraction).toContain("17 yıl 0 ay = 16 yıl 12 ay");
});

it("compares the two other birthdays in months, independently of the observation date", () => {
  const solution = (2015 - 2011) * 12 + (12 - 5);
  const possible = otherBirthdays.options.map(({ text }) => {
    const [years, months = 0] = text.match(/\d+/g)!.map(Number);
    return years * 12 + months;
  });
  expect(possible[otherBirthdays.correct]).toBe(solution);
  expect(possible.filter(value => value === solution)).toHaveLength(1);
});

it("keeps feedback hidden and prints both calculations without controls", () => {
  const lesson = renderToStaticMarkup(createElement(BirthdayTimelineFigure));
  const sheet = renderToStaticMarkup(createElement(BirthdayTimelineFigure, { reference: true }));
  expect(lesson).toContain("1 Şubat 2026");
  for (const { why } of otherBirthdays.options) expect(lesson).not.toContain(why);
  expect(sheet.match(/role="img"/g)).toHaveLength(2);
  expect(sheet).toContain("192 − 138 = 54 ay = 4 yıl 6 ay");
  expect(sheet).toContain("198 − 144 = 54 ay = 4 yıl 6 ay");
  expect(sheet).not.toMatch(/<button|<input|Ekin/);
});
