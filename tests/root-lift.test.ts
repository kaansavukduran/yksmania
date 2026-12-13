import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { rootLift } from "../src/learning/rootLift";
import { RootLiftFigure, ShiftLiftFigure } from "../src/learning/RootLiftFigure";

describe("tepe yüksekliği ile kök sayısı", () => {
  for (const h of [-1,0,1]) for (const k of [-4,-3,-2,-1,0,1,2]) {
    it("x = " + h + " simetrisi, k = " + k, () => {
      const m = rootLift(h,k);
      const b = -2*h, c = h*h+k;
      expect(m.delta).toBeCloseTo(b*b-4*c);
      expect(m.roots).toHaveLength(k < 0 ? 2 : k === 0 ? 1 : 0);
      for (const x of m.roots) expect(x*x+b*x+c).toBeCloseTo(0, 10);
      if (k < 0) expect(m.roots[1] - m.roots[0]).toBeCloseTo(Math.sqrt(m.delta));
      for (const x of [-2,-1,0,1,2]) {
        const x1 = h+x, x2 = h-x;
        expect(x1*x1+b*x1+c).toBe(x2*x2+b*x2+c);
      }
    });
  }
  it("shows exact roots and rejects positions outside the controls", () => {
    expect(rootLift(-1,-3).solution).toContain("−1 ± √3");
    expect(rootLift(0,-2).solution).toContain("± √2");
    expect(rootLift(1,-4).solution).toContain("x = −1 veya x = 3");
    for (const [x,y] of [[0.1,0],[0,-5],[0,3],[0,NaN],[2,-2]]) expect(() => rootLift(x,y)).toThrow(RangeError);
  });
  it("retains separate worked comparisons on the two sheets", () => {
    const equation = renderToStaticMarkup(createElement(RootLiftFigure, {reference:true}));
    const shift = renderToStaticMarkup(createElement(ShiftLiftFigure, {reference:true}));
    expect(equation.match(/data-root=/g)).toHaveLength(3);
    expect(shift.match(/data-root=/g)).toHaveLength(4);
    expect(shift).toContain("x = −3 veya x = 1");
  });
});
