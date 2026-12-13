import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import SampleWindowFigure from "../src/learning/SampleWindowFigure";
import { cleanAirQuestion, sampleWindow, sampleWindowSupplement } from "../src/learning/sampleWindow";

const indices = [0, 1, 2] as const;

it("distinguishes the limits of eyesight from a claim about a representative sample", () => {
  const rows = indices.map(v => indices.map(w => sampleWindow(v, w).answer));
  expect(rows).toEqual([
    ["Heterojen", "Homojen", "Heterojen"],
    ["Gözlem yetersiz", "Heterojen", "Heterojen"],
    ["Gözlem yetersiz", "Homojen", "Homojen"],
  ]);
  for (const v of indices) for (const w of indices) {
    expect(sampleWindow(v, w).evidence).not.toMatch(/homojen|heterojen/iu);
  }
});

it("keeps dissolved molecules distinct from a crystal and an unresolved droplet dispersion", () => {
  expect(sampleWindow(0, 1).scene).toBe(sampleWindow(2, 1).scene);
  expect(sampleWindow(0, 2).scene).toBe("lattice");
  expect(sampleWindow(1, 0).scene).toBe("plain");
  expect(sampleWindow(1, 1).scene).toBe("drops");
  expect(sampleWindow(1, 2).why).toContain("ayrı bir faz");
  expect(sampleWindowSupplement.examples[0].steps).toHaveLength(3);
});

it("withholds feedback and distinguishes a gas solution from an aerosol", () => {
  const page = renderToStaticMarkup(createElement(SampleWindowFigure));
  expect(page).toContain('data-detail="solution"');
  expect(page).not.toContain(sampleWindow(0, 1).why);
  for (const { why } of cleanAirQuestion.options) expect(page).not.toContain(why);
  expect(cleanAirQuestion.options[cleanAirQuestion.correct].text).toContain("Tek gaz fazında");
});

it("prints the upper solution beside the lower crystals with independent clipping masks", () => {
  const sheet = renderToStaticMarkup(createElement(SampleWindowFigure, { reference: true }));
  expect(sheet).toContain("Üst örnek · Homojen");
  expect(sheet).toContain("Dip örneği · Heterojen");
  expect(sheet).toContain('data-detail="solution"');
  expect(sheet).toContain('data-detail="lattice"');
  const ids = [...sheet.matchAll(/<clipPath id="([^"]+)"/g)].map(m => m[1]);
  expect(new Set(ids).size).toBe(2);
  for (const id of ids) expect(sheet).toContain(`url(#${id})`);
  expect(sheet).not.toMatch(/<button|<input/);
});
