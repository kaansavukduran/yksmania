import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { panFrame, weighings, type PanMove } from "../src/learning/panBalance";
import PanBalanceFigure from "../src/learning/PanBalanceFigure";

type Move = PanMove | "divide";

it("keeps the original mass across both orders and all ways to empty the common loads", () => {
  let paths = 0;
  for (const [index, w] of weighings.entries()) {
    const root = [4, 2, 3.5][index];
    function walk(history: Move[]) {
      const frame = panFrame(w, history);
      const left = frame.leftBoxes * root + frame.leftGrams;
      const right = frame.rightBoxes * root + frame.rightGrams;
      expect(frame.sign).toBe(Math.sign(left - right));
      expect(frame.pending === null).toBe(left === right);
      if (frame.divided) {
        expect(frame.leftBoxes).toBe(1);
        expect(frame.rightGrams).toBe(root);
        expect(frame.check).toContain(["14 g", "9 g", "25/2 g"][index]);
        paths++;
      } else if (frame.pending) {
        expect(frame.expression).toContain(left > right ? " > " : " < ");
        expect(frame.canDivide).toBe(false);
        walk([...history, frame.pending]);
      } else if (frame.canDivide) {
        expect(frame.parts).toBe(w.boxes - 1);
        walk([...history, "divide"]);
      } else {
        for (const target of ["both", "left", "right"] as const) {
          if (frame.rightBoxes) walk([...history, { target, item: "boxes" }]);
          if (frame.leftGrams) walk([...history, { target, item: "grams" }]);
        }
      }
    }
    walk([]);
  }
  expect(paths).toBe(3 * 2 * 3 * 3);
});

it("prevents invalid division, removing a missing weight or repairing with a different object", () => {
  const w = weighings[0];
  const grams = { target: "both", item: "grams" } as const;
  expect(() => panFrame(w, ["divide"])).toThrow(RangeError);
  expect(() => panFrame(w, [grams, grams])).toThrow(RangeError);
  expect(() => panFrame(w, [{ target: "left", item: "grams" }, { target: "right", item: "boxes" }]))
    .toThrow(RangeError);
});

it("prints all four stages including an exact half gram without controls", () => {
  const paper = renderToStaticMarkup(createElement(PanBalanceFigure, { reference: true }));
  expect(paper.match(/role="img"/g)).toHaveLength(4);
  expect(paper.match(/data-gram="0.5"/g)).toHaveLength(1);
  expect(paper).toContain("x = 7/2");
  expect(paper).toContain("7/2 + 9 = 25/2 g");
  expect(paper).not.toMatch(/<button|<input|NaN|Infinity/);
});
