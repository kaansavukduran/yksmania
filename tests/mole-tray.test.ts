import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import {
  exactCount,
  quartersFor,
  scientificCount,
  slots,
  trayRows,
} from "../src/learning/moleTray";
import { MoleTrayFigure, TrayDrawing } from "../src/learning/MoleTrayFigure";

it("recovers the same amount in either direction and preserves every exact digit", () => {
  expect(exactCount(4)).toBe(602214076000000000000000n);
  for (const i of slots) expect(quartersFor(exactCount(i))).toBe(i);
  expect(scientificCount(exactCount(0))).toBe("0");
  expect(scientificCount(exactCount(1))).toBe("1,50553519 × 10²³");
  expect(scientificCount(exactCount(3))).toBe("4,51660557 × 10²³");
  expect(scientificCount(exactCount(8))).toBe("1,204428152 × 10²⁴");
  expect(() => quartersFor(exactCount(1) + 1n)).toThrow();
});
it("water, oxygen and calcium chloride apply the formula subscripts to the chosen entity", () => {
  for (const u of slots) {
    const w = trayRows("water", u),
      o = trayRows("oxygen", u),
      c = trayRows("salt", u);
    expect(w.map((r) => r.entities)).toEqual([
      exactCount(u),
      exactCount(u * 2),
      exactCount(u),
    ]);
    expect(o.map((r) => r.entities)).toEqual([
      exactCount(u),
      exactCount(u * 2),
    ]);
    expect(c.map((r) => r.entities)).toEqual([
      exactCount(u),
      exactCount(u),
      exactCount(u * 2),
    ]);
    expect(c[1].entities * 2n).toBe(c[2].entities);
    expect(c[0].counted).toBe("CaCl₂ formül birimi");
    expect(o[0].counted).toBe("O₂ molekülü");
  }
});
it("puts every chemical species on the same quarter-mole scale in the drawing", () => {
  for (const material of ["water", "oxygen", "salt"] as const)
    for (const quarters of slots) {
      const html = renderToStaticMarkup(
        createElement(TrayDrawing, { material, quarters }),
      );
      const rows = trayRows(material, quarters);
      expect(html.match(/data-filled="true"/g)?.length ?? 0).toBe(
        rows.reduce((s, r) => s + r.quarters, 0),
      );
      for (const r of rows)
        expect(html).toContain(r.counted + " için " + r.quarters + " bölme");
    }
});
it("prints the solved ion count with the distinction between ions and formula units", () => {
  const sheet = renderToStaticMarkup(
    createElement(MoleTrayFigure, { reference: true }),
  );
  expect(sheet).toContain("4,51660557 × 10²³ formül birimi");
  expect(sheet).toContain("1,5 mol Cl⁻ iyonu");
  expect(sheet).not.toMatch(/<input|<select|<button/);
});
