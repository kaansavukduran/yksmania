import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { initialPressures, kPa, pressureMatch } from "../src/learning/pressureMatch";
import PressureMatchFigure from "../src/learning/PressureMatchFigure";

it("checks the two readings and absolute pressure on every setting in SI units", () => {
  for (let force = 0; force <= 10; force += 2) for (const area of [10, 20, 40]) {
    for (let depth = 0; depth <= 100; depth += 5) for (const lowAir of [false, true]) {
      const m = pressureMatch({ force, area, depth, lowAir });
      expect(m.solidPa).toBe(force * 10000 / area);
      expect(m.headPa).toBe(depth * 100);
      expect(m.totalPa).toBe((lowAir ? 90000 : 100000) + depth * 100);
      expect(m.instruction).toContain(m.headPa > m.solidPa ? "yukarı çek" :
        m.headPa < m.solidPa ? "aşağı indir" : force ? "eşit" : "sıfırda");
    }
  }
});

it("distinguishes an open surface from a vacuum and rejects invalid devices", () => {
  expect(pressureMatch({ ...initialPressures, depth: 0 })).toMatchObject({ headPa: 0, totalPa: 100000 });
  expect(kPa(1500)).toBe("1,5 kPa");
  for (const change of [{ area: 0 }, { force: -2 }, { depth: NaN }])
    expect(() => pressureMatch({ ...initialPressures, ...change })).toThrow(RangeError);
});

it("matches the worked pairs on paper without interactive controls", () => {
  const paper = renderToStaticMarkup(createElement(PressureMatchFigure, { reference: true }));
  expect(paper.match(/<svg/g)).toHaveLength(2);
  expect(paper).toContain("Tabla 4 kPa, suyun katkısı 4 kPa");
  expect(paper).toContain("Tabla 8 kPa, suyun katkısı 8 kPa");
  expect(paper).toContain("108 kPa");
  expect(paper).not.toMatch(/<button|<input/);
});
