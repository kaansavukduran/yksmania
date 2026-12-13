import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import PairLoupeFigure, { PairLens } from "../src/learning/PairLoupeFigure";
import { pairLoupe } from "../src/learning/pairLoupe";

it("iki molekülün yerini ve büyüteçteki atomları 12 görünümde SVG üzerinden okur", () => {
  for (const substance of ["Cl₂","HCl"] as const) for (const focus of ["iç","ara"] as const) {
    for (let k=0; k<3; k++) {
      const state = pairLoupe(substance, focus, k);
      const svg = renderToStaticMarkup(createElement(PairLens, { row: state }));
      const xs = [...svg.matchAll(/translate\((\d+) (?:40|172)\)/g)].map(a => Number(a[1]));
      expect(xs).toHaveLength(6);
      expect(xs[1]-xs[0]).toBe(60);
      expect(xs[3]-xs[2]).toBe(60);
      expect(xs[2]-xs[1]).toBe([84,132,180][k]);
      expect(xs[5]-xs[4]).toBe(1.5*(focus === "iç" ? 60 : xs[2]-xs[1]));
      expect(svg.match(/data-bond=/g)).toHaveLength(2);
      expect(svg.includes("data-shared=")).toBe(focus === "iç");
      if (focus === "iç") {
        const density = svg.match(/<radialGradient [^>]*cx="([.0-9]+)" cy=".5" r=".53"/);
        expect(density?.[1]).toBe(substance === "Cl₂" ? ".5" : ".36");
      } else expect(svg).not.toContain('r=".53"');
      expect(svg.includes("data-pull=")).toBe(focus === "ara");
      expect([...svg.matchAll(/>(H|Cl)<\/text>/g)].slice(-2).map(m => m[1])).toEqual(
        substance === "Cl₂" ? ["Cl","Cl"] : focus === "iç" ? ["Cl","H"] : ["H","Cl"]);
      expect([...svg.matchAll(/>(δ[+−])<\/text>/g)].map(m => m[1])).toEqual(
        substance === "Cl₂" ? [] : focus === "iç" ? ["δ−","δ+"] : ["δ+","δ−"]);
    }
  }
});

it("HCl çiftinde London katkısını ve her iki türün iç bağını korur", () => {
  expect(pairLoupe("Cl₂","iç",0).heading).toBe("Cl–Cl · Apolar kovalent bağ");
  expect(pairLoupe("Cl₂","ara",1).heading).toBe("Cl···Cl · London çekimi");
  expect(pairLoupe("HCl","iç",1).heading).toBe("Cl–H · Polar kovalent bağ");
  expect(pairLoupe("HCl","ara",2).heading).toBe("H···Cl · Dipol–dipol ve London");
  for (const invalid of [-1, .5, 3, NaN]) expect(() => pairLoupe("HCl","ara",invalid)).toThrow(RangeError);
});

it("kağıtta önce iç bağı, sonra uzaklaştırılan komşuları denetimsiz gösterir", () => {
  const sheet = renderToStaticMarkup(createElement(PairLoupeFigure, { reference: true }));
  expect(sheet.match(/data-bond=/g)).toHaveLength(4);
  expect(sheet).toContain("Cl–Cl · Apolar kovalent bağ");
  expect(sheet).toContain("Cl···Cl · London çekimi");
  expect(sheet).not.toMatch(/<button|<input/);
});
