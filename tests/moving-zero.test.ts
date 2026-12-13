import { expect, it } from "vitest";
import { anchors, movingZeroSupplement, readRuler, rulerTask } from "../src/learning/movingZero";

it("changes both coordinates by the same amount without moving the marks", () => {
  for (let s = anchors.low; s <= anchors.high; s++) {
    const view = readRuler(s);
    expect(view.left).toBe(-2 - s);
    expect(view.right).toBe(4 - s);
    expect(view.gap).toBe(6);
    expect(view.gap).toBe(Math.abs(view.left - view.right));
    expect(view.first).toBe(Math.abs(view.left));
    expect(view.second).toBe(Math.abs(view.right));
    expect(view.sum - view.gap).toBe(2 * Math.max(0, -2 - s, s - 4));
    expect(view.sum === view.gap).toBe(s >= -2 && s <= 4);
  }
});

it("counts an endpoint once, even when the first or last leg has zero length", () => {
  expect(readRuler(-2)).toMatchObject({ left: 0, right: 6, first: 0, second: 6, sum: 6 });
  expect(readRuler(4)).toMatchObject({ left: -6, right: 0, first: 6, second: 0, sum: 6 });
  expect(readRuler(-2).explanation).toContain("A ile çakışıyor");
  expect(readRuler(4).explanation).toContain("B ile çakışıyor");
});

it("distinguishes an outside reference from a negative distance", () => {
  expect(readRuler(6).distance).toBe("|B − A| = |−2 − (−8)| = 6");
  expect(readRuler(6).viaZero).toBe("|A| + |B| = 8 + 2 = 10");
  expect(readRuler(-5)).toMatchObject({ left: 3, right: 9, gap: 6, outside: 3, sum: 12 });
  for (const bad of [-6, 7, 0.5, NaN]) expect(() => readRuler(bad)).toThrow();
});

it("checks the transfer against a different pair and keeps its explanation out of the lesson", () => {
  const a = 2 - 4, b = 9 - 4;
  const answer = "−" + Math.abs(a) + " ve " + b + ", uzaklık " + Math.abs(a - b);
  expect(rulerTask.options[rulerTask.correct].label).toBe(answer);
  expect(rulerTask.options.filter(o => o.label === answer)).toHaveLength(1);
  expect(JSON.stringify(movingZeroSupplement)).not.toContain(rulerTask.options[rulerTask.correct].why);
});
