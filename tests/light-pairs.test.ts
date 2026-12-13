import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import LightPairsFigure from "../src/learning/LightPairsFigure";
import { compareLight, lightContrast, lightPairsExample, lightPairsNote, lightPairsTitle } from "../src/learning/lightPairs";

it("ayrı kontrollerle aynı iki ışık süresini karşılaştırır, iki çaprazın da sınırını korur", () => {
  for (const [control, treatment, difference, valid] of [
    [0, 1, 2, true], [2, 3, 4, true], [0, 3, 7, false], [2, 1, -1, false],
  ] as const) {
    const trial = { control, treatment };
    const pair = compareLight(trial);
    expect([pair.difference, pair.valid, pair.feedback]).toEqual([difference, valid, ""]);
    expect(pair.changed).toEqual(valid ? ["light"] : ["light", "water"]);
    expect(pair.a.light).toBe(4);
    expect(pair.b.light).toBe(8);
    expect(compareLight({ ...trial, answer: valid }).feedback).toMatch(/^Doğru/);
    expect(compareLight({ ...trial, answer: !valid }).feedback).toMatch(/^Satırları/);
  }
  expect(compareLight({ control: 2, treatment: 1 }).equation).toBe("B − C = 6 − 7 = −1 cm");
  expect(lightContrast).toBe("20 mL için B − A = 2 cm. 40 mL için D − C = 4 cm.");
});

it("aynı ölçekte 12 gözlem, 4 ortalama ve kağıtta iki eşlenmiş satır gösterir", () => {
  expect(lightPairsNote.figureTitle).toBe(lightPairsTitle);
  expect(lightPairsNote.examples).toEqual([lightPairsExample]);
  const initial = renderToStaticMarkup(createElement(LightPairsFigure));
  expect(initial).toContain('data-pair="AD"');
  expect(initial).not.toContain("Doğru.");
  const paper = renderToStaticMarkup(createElement(LightPairsFigure, { reference: true }));
  expect(paper).toContain('data-pair="AB"');
  expect(paper).toContain('data-pair="CD"');
  expect(paper).not.toMatch(/data-pair="AD"|<button|<input/);
  expect([...paper.matchAll(/<circle cy="(-?\d+)"/g)].map(m => Number(m[1]))).toEqual([-15,-20,-25,-25,-30,-35,-30,-35,-40,-50,-55,-60]);
  expect([...paper.matchAll(/data-mean="(\d+)"[^>]*y1="(\d+)"/g)].map(m => [Number(m[1]), Number(m[2])])).toEqual([[4,54],[6,44],[7,39],[11,19]]);
});
