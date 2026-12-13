import { expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import CellSectionFigure from "../src/learning/CellSectionFigure";
import { geometry, project } from "../src/learning/cellSection";

it("Çekirdek yalnız hayvan örneğinde. Dönüş ve ayrılma boyunca her nokta kadrajda kalır.", () => {
  for (const animal of [false, true])
    for (let a = 0; a <= 360; a += 5) {
      const flat = geometry(animal, a, 0);
      expect(Boolean(flat.nucleus)).toBe(animal);
      expect(flat.grains).toHaveLength(10);
      for (let gap = 0; gap <= 100; gap += 5) {
        const g = geometry(animal, a, gap);
        expect(
          [...g.dna, ...g.grains].every(
            ([x, y]) => x > 5 && y > 5 && x < 235 && y < 241,
          ),
        ).toBe(true);
        expect(g.center[0]).toBeCloseTo(flat.center[0]);
        expect(flat.center[1] - g.center[1]).toBeCloseTo(
          gap * 1.21 * Math.sqrt(1 - 0.62 ** 2),
        );
        if (gap === 0 && g.nucleus) {
          const [x, y] = g.nucleus;
          expect(
            g.dna.every(
              ([u, v]) => ((u - x) / 30) ** 2 + ((v - y) / 18) ** 2 < 1,
            ),
          ).toBe(true);
        }
      }
    }
});
it("Kesit tam turdan sonra aynı noktaya döner", () => {
  const p = project([25, 18, 4], 0),
    q = project([25, 18, 4], 360);
  expect(q[0]).toBeCloseTo(p[0]);
  expect(q[1]).toBeCloseTo(p[1]);
});
it("Kağıtta iki örnek ve ortak yapılar sabit kalır", () => {
  const s = renderToStaticMarkup(
    createElement(CellSectionFigure, { reference: true }),
  );
  expect(s.match(/data-part="envelope"/g)).toHaveLength(1);
  for (const part of ["membrane", "ribosome", "dna"])
    expect(s.match(new RegExp('data-part="' + part + '"', "g"))).toHaveLength(
      2,
    );
  expect(s).not.toMatch(/<button|<input/);
});
