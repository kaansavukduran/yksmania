import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import ExponentRailFigure from "../src/learning/ExponentRailFigure";
import { exponentFrame, railTasks } from "../src/learning/exponentRail";

it("checks both place-value tracks against independent integer shifts through all 28 choices", () => {
  for (const { digitPair, start } of railTasks) {
    const task = digitPair === 32 ? railTasks[0] : railTasks[1];
    for (let e = -3; e <= 3; e++) {
      for (const hold of ["coefficient", "value"] as const) {
        const state = exponentFrame(task, e, hold);
        const fixed = hold === "coefficient";
        const top = digitPair * 10 ** (4 + (fixed ? 0 : start - e));
        const bottom = digitPair * 10 ** (4 + (fixed ? e : start));
        expect(state.top.digits).toBe(String(top).padStart(9, "0"));
        expect(state.bottom.digits).toBe(String(bottom).padStart(9, "0"));
        expect(state.top.first).toBe(fixed ? 3 : 3 - start + e);
        expect(state.bottom.first).toBe(3 - (fixed ? e : start));
        expect(state.standard).toBe(fixed || e === start);
        expect(state.factorText).toBe(e < start ? "1/" + 10 ** (start - e) : String(10 ** (e - start)));
        expect(state.changedBy).toBe(fixed ? state.factorText : "1");
      }
    }
  }
});

it("retains fractional zeros, interprets negative powers and normalizes the transfer example", () => {
  expect(exponentFrame(railTasks[0], -3, "coefficient").equation).toBe("3,2 × 10⁻³ = 0,0032");
  expect(exponentFrame(railTasks[0], 3, "value").equation).toBe("0,00032 × 10³ = 0,32");
  expect(exponentFrame(railTasks[1], -2, "value")).toMatchObject({
    normalized: "6,4 × 10⁰", equation: "640 × 10⁻² = 6,4", standard: false,
  });
  for (const invalid of [4, -4, NaN, 1.5]) expect(() => exponentFrame(railTasks[0], invalid, "value")).toThrow(RangeError);
});

it("pairs equivalent and scaled examples on paper and keeps the lesson challenge unrevealed", () => {
  const paper = renderToStaticMarkup(createElement(ExponentRailFigure, { reference: true }));
  expect(paper.match(/role="img"/g)).toHaveLength(2);
  expect(paper).toContain("3,2 × 10¹ = 32");
  expect(paper).toContain("0,032 × 10¹ = 0,32");
  expect(paper).not.toMatch(/<button|<input|NaN|Infinity/);
  const initial = renderToStaticMarkup(createElement(ExponentRailFigure));
  expect(initial).not.toContain("640 × 10⁻²");
  expect(initial).toContain("3,2 × 10⁻¹ = 0,32");
});
