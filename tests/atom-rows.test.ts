import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import AtomRowsFigure, { AtomCount } from "../src/learning/AtomRowsFigure";
import { atomRows, firstCount } from "../src/learning/atomRows";

it("256 denemede elementleri bağımsız sayar ve yalnız iki doğru oranı kabul eder", () => {
  const values = [1,2,3,4];
  const accepted: number[][] = [];
  for (const a of values) for (const b of values) for (const c of values) for (const d of values) {
    const data = atomRows([a,b,c,d]);
    expect(data.rows.map(r => [r.symbol, r.left, r.right])).toEqual([
      ["Na", a, 2*b], ["H", a, 2*d], ["C", a, b+c], ["O", 3*a, 3*b+2*c+d],
    ]);
    expect(data.lhs).toBe(6*a);
    expect(data.rhs).toBe(6*b+3*c+3*d);
    if (data.balanced) accepted.push([a,b,c,d]);
  }
  expect(accepted).toEqual([[2,1,1,1],[4,2,2,2]]);
  expect(atomRows(accepted[1]).verdict).toContain("2’ye bölerek");
  for (const last of [0, -1, 4.1, 5, NaN]) expect(() => atomRows([2,1,1,last])).toThrow(RangeError);
  expect(() => atomRows([2,1,1])).toThrow(RangeError);
});

it("18 ve 18 eşitken sodyum ve hidrojeni ayrı ayrı açık bırakır", () => {
  const data = atomRows(firstCount);
  expect([data.lhs, data.rhs, data.balanced]).toEqual([18, 18, false]);
  expect(data.verdict).toContain("Na solda 1 fazla. H sağda 1 fazla.");
  for (const trial of [firstCount,[2,1,1,1],[4,4,4,4],[1,4,4,4]]) {
    const frame = atomRows(trial);
    const svg = renderToStaticMarkup(createElement(AtomCount, { data: frame }));
    const lanes = svg.split('data-element="').slice(1);
    expect(lanes).toHaveLength(4);
    frame.rows.forEach(({ symbol, left, right }, j) => {
      expect(lanes[j].startsWith(symbol + '"')).toBe(true);
      const sides = lanes[j].split('data-side="').slice(1);
      expect(sides.map(part => part.split("<circle").length-1)).toEqual([left,right]);
      expect(lanes[j].split('fill="#fffaf5"').length-1).toBe(Math.abs(left-right));
    });
  }
});

it("kağıt sade katsayıları, oksijen toplamını ve tüm eşleri gösterir", () => {
  const paper = renderToStaticMarkup(createElement(AtomRowsFigure, { reference: true }));
  expect(paper).toContain("2 NaHCO₃ → Na₂CO₃ + CO₂ + H₂O");
  expect(paper).toContain("1 × 3 + 1 × 2 + 1 × 1 = 6");
  expect(paper.match(/<circle/g)).toHaveLength(24);
  expect(paper).not.toMatch(/<select|<button|fill="#fffaf5"/);
});
