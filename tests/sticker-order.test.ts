import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import StickerOrderFigure from "../src/learning/StickerOrderFigure";
import { returnPuzzle, reverseStep, stickerOrder } from "../src/learning/stickerOrder";

it("copies only the stickers already present and retraces both compositions for all inputs", () => {
  for (let x = 0; x <= 6; x++) for (const order of ["gf", "fg"] as const) {
    const ribbon = stickerOrder(x, order);
    const firstAdds = order === "gf";
    expect(ribbon.numbers).toEqual(firstAdds ? [x, x + 3, 2 * x + 6] : [x, 2 * x, 2 * x + 3]);
    expect(ribbon.other).toBe(firstAdds ? 2 * x + 3 : 2 * x + 6);
    expect(ribbon.strips.map(s => s.length)).toEqual(ribbon.numbers);
    const stars = ribbon.strips[2].replaceAll("o", "");
    expect(stars).toBe(firstAdds ? "******" : "***");
    for (const level of [2, 1] as const) {
      const op = ribbon.steps[level - 1];
      expect(reverseStep(ribbon, level, op)).toMatchObject({ correct: true, level: level - 1, trial: ribbon.numbers[level - 1] });
      expect(reverseStep(ribbon, level, op === "f" ? "g" : "f")).toMatchObject({ correct: false, level });
    }
  }
  for (const invalid of [-1, 2.5, 7, NaN]) expect(() => stickerOrder(invalid, "gf")).toThrow(RangeError);
});

it("distinguishes matching one numerical result from inverting a function", () => {
  const ribbon = stickerOrder(3, "gf");
  expect(ribbon.numbers).toEqual([3, 6, 12]);
  expect(reverseStep(ribbon, 1, "g")).toMatchObject({ correct: false, trial: 3, level: 1 });
  expect(reverseStep(ribbon, 1, "g").message).toContain("8 ÷ 2 = 4");
  expect(reverseStep(ribbon, 1, "f")).toMatchObject({ correct: true, trial: 3, level: 0 });
});

it("finds one valid input in the independent return problem", () => {
  const matches = returnPuzzle.options.map(({ text }) => 3 * Number(text) - 6 === 15);
  expect(matches).toEqual(returnPuzzle.options.map((_, i) => i === returnPuzzle.correct));
});

it("keeps the return puzzle hidden until checked and prints two complete return paths", () => {
  const lesson = renderToStaticMarkup(createElement(StickerOrderFigure));
  const sheet = renderToStaticMarkup(createElement(StickerOrderFigure, { reference: true }));
  expect(lesson.match(/data-sticker="star"/g)).toHaveLength(9);
  for (const { why } of returnPuzzle.options) expect(lesson).not.toContain(why);
  expect(sheet.match(/role="img"/g)).toHaveLength(2);
  expect(sheet).toContain("14 ÷ 2 = 7. 7 − 3 = 4.");
  expect(sheet).toContain("11 − 3 = 8. 8 ÷ 2 = 4.");
  expect(sheet).not.toMatch(/<button|<input/);
});
