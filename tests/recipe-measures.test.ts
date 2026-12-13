import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { measureRecipe, recipeTotals, recipeMeasuresTitle } from "../src/learning/recipeMeasures";
import RecipeMeasuresFigure from "../src/learning/RecipeMeasuresFigure";
import { ratioSource016Sections } from "../src/learning/ratioSource016Revision";

it("preserves total volume and finds the unique 3 to 5 ratio from the two measured ingredients", () => {
  expect(recipeTotals).toEqual([32, 40, 48, 56]);
  let states = 0;
  for (const total of recipeTotals) {
    const matches = [];
    for (let added = 0; added <= total - 32; added++) {
      const r = measureRecipe(total, added);
      expect(r.essence + r.water).toBe(total);
      expect(r.essence - 12).toBe(added);
      expect(r.water - 20).toBe(total - 32 - added);
      expect(r.shareWidth / 320).toBeCloseTo(r.essence / total);
      expect(r.targetWidth).toBe(120);
      expect(r.comparison).toBe(Math.sign(r.essence * 5 - r.water * 3));
      if (!r.comparison) {
        matches.push(added);
        expect(r.shareText).toBe("3/8");
        expect(r.percent).toBe("%37,5");
        expect(r.needed).toBe(added);
      }
      states++;
    }
    expect(matches).toEqual([3 * (total / 8 - 4)]);
  }
  expect(states).toBe(52);
});

it("uses the existing guide anchor and distinguishes a part ratio from a share of the total", () => {
  expect(ratioSource016Sections.filter(s => s.title === recipeMeasuresTitle)).toHaveLength(1);
  expect(measureRecipe(40, 0)).toMatchObject({ ratioText: "3 : 7", shareText: "3/10", percent: "%30" });
  expect(measureRecipe(40, 3)).toMatchObject({ ratioText: "3 : 5", shareText: "3/8", addedWater: 5 });
  expect(measureRecipe(56, 0).percent).toBe("yaklaşık %21,4");
  for (const [total, added] of [[31, 0], [40, -1], [40, 9], [48, 1.5], [56, NaN]])
    expect(() => measureRecipe(total, added)).toThrow(RangeError);
});

it("prints the same total at two different concentrations without controls", () => {
  const sheet = renderToStaticMarkup(createElement(RecipeMeasuresFigure, { reference: true }));
  expect(sheet.match(/role="img"/g)).toHaveLength(2);
  expect(sheet).toContain("12 L öz + 28 L su = 40 L");
  expect(sheet).toContain("15 L öz + 25 L su = 40 L");
  expect(sheet).not.toMatch(/<input|<button|NaN|Infinity/);
});
