import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { factorialGuide } from "../src/learning/guides/primeFactorial";
import { factorialSource033Pack } from "../src/learning/factorialSource033";
import { permutationGuides032033, permutationSheets032033 } from "../src/learning/permutationSources032033";
import { puppetRow, rowNote } from "../src/learning/puppetRow";
import { FirstRowFigure, GuestRowFigure, PairRowFigure, TwinRowFigure } from "../src/learning/PuppetRowFigure";

it("counts every possible seating prefix independently, removing physical labels from identical puppets", () => {
  for (const [kind, stock, n, expected] of [
    ["first", "ABC", 3, 6], ["guest", "ABCD", 4, 18], ["pair", "ABCD", 2, 12], ["twin", "AABC", 4, 12],
  ] as const) {
    const rows = new Set<string>();
    function visit(order: number[]) {
      if (order.length === n) {
        const text = order.map(i => stock[i]).join("");
        if (kind !== "guest" || text[0] !== "A") rows.add(text);
        return;
      }
      for (let i = 0; i < stock.length; i++) if (!order.includes(i)) visit([...order, i]);
    }
    visit([]);
    expect(rows.size).toBe(expected);
    const prefixes = new Set([...rows].flatMap(row => Array.from({ length: n + 1 }, (_, i) => row.slice(0, i))));
    for (const prefix of prefixes) {
      const state = puppetRow(kind, prefix);
      const possible = [...rows].filter(s => s.startsWith(prefix));
      expect(state.total).toBe(possible.length);
      const choices = [...new Set(possible.map(s => s[prefix.length]).filter(Boolean))];
      expect(state.options).toEqual(choices.map(letter => ({ letter, count: possible.filter(s => s[prefix.length] === letter).length })));
    }
  }
});

it("preserves 0!, distinct orders, unequal branches and the restriction on seat one", () => {
  expect(puppetRow("first", "ABC")).toMatchObject({ total: 1, formula: "0!", free: 0 });
  expect(puppetRow("guest", "B").options.map(o => o.letter)).toEqual(["A", "C", "D"]);
  expect(puppetRow("pair", "BA").remaining).toBe("CD");
  expect(puppetRow("twin", "").options.map(o => o.count)).toEqual([6, 3, 3]);
  expect(() => puppetRow("guest", "AB")).toThrow(RangeError);
  expect(() => puppetRow("pair", "ABC")).toThrow(RangeError);
  expect(() => puppetRow("first", "AA")).toThrow(RangeError);
  expect(() => puppetRow("twin", "AAA")).toThrow(RangeError);
});

it("keeps the published examples, connects four sections and shows two controls-free worked rows per sheet", () => {
  for (const [guide, sheet, kind, View] of [
    [factorialGuide.sections, factorialGuide.sections, "first", FirstRowFigure],
    [factorialSource033Pack.sections, factorialSource033Pack.sheet, "guest", GuestRowFigure],
    [permutationGuides032033[0].sections, permutationSheets032033[0].sections, "pair", PairRowFigure],
    [permutationGuides032033[1].sections, permutationSheets032033[1].sections, "twin", TwinRowFigure],
  ] as const) {
    const note = rowNote(kind);
    expect(guide.filter(s => s.title === note.title)).toHaveLength(note.appendSection ? 0 : 1);
    expect(sheet.filter(s => s.title === note.sheetTitle)).toHaveLength(note.appendSection ? 0 : 1);
    const html = renderToStaticMarkup(createElement(View, { reference: true }));
    expect(html.match(/role="img"/g)).toHaveLength(2);
    expect(html).not.toMatch(/<input|<button|NaN|Infinity/);
  }
});
