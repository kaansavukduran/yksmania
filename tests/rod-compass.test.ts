import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { geometryFoundation031Guides, geometryFoundation031Sheets } from "../src/learning/geometryFoundation031";
import { rodCompass, rodCompassNote, rodCompassTitle } from "../src/learning/rodCompass";
import RodCompassFigure from "../src/learning/RodCompassFigure";

it("checks both traces against Heron's area or the shortest gap at all 1539 settings", () => {
  const states = { valid: 0, tangent: 0, apart: 0 };
  for (let ac = 1; ac <= 9; ac++) for (let bc = 1; bc <= 9; bc++) for (let ab = 1; ab <= 19; ab++) {
    const s = (ac + bc + ab) / 2;
    const areaSquared = s * (s - ac) * (s - bc) * (s - ab);
    const m = rodCompass({ ac, bc, ab });
    const y = m.corner?.y ?? 0;
    expect(Math.hypot(m.tipA, y)).toBeCloseTo(ac, 10);
    expect(Math.hypot(m.tipB - ab, y)).toBeCloseTo(bc, 10);
    if (areaSquared > 0) {
      states.valid++;
      expect(ab * y / 2).toBeCloseTo(Math.sqrt(areaSquared), 10);
      expect(m.gap).toBe(0);
      const { A, B, C } = m.angles!;
      expect(A + B + C).toBeCloseTo(180, 9);
      for (const [side, angle] of [[bc, A], [ac, B], [ab, C]]) {
        if (side === Math.max(ac, bc, ab)) expect(angle).toBeCloseTo(Math.max(A, B, C), 9);
      }
    } else {
      states[areaSquared === 0 ? "tangent" : "apart"]++;
      expect(m.corner).toBeNull();
      expect(m.angles).toBeFalsy();
      expect(m.gap).toBe(2 * Math.max(ac, bc, ab) - 2 * s);
    }
  }
  expect(states.valid + states.tangent + states.apart).toBe(1539);
});

it("excludes both tangencies, keeps correct angle ties and rejects zero-length rods", () => {
  const sample = (ab: number) => rodCompass({ ac: 7, bc: 3, ab });
  expect(sample(4).reason).toContain("içten");
  expect(sample(10).reason).toContain("dıştan");
  expect(sample(5).corner).toBeTruthy();
  expect(rodCompass({ ac: 4, bc: 3, ab: 5 }).angles?.C).toBeCloseTo(90);
  expect(rodCompass({ ac: 4, bc: 4, ab: 4 }).angleText).toContain("60°");
  expect(rodCompass({ ac: 6, bc: 4, ab: 6 }).angleText).toContain("B ve C");
  expect(() => sample(0)).toThrow(RangeError);
  expect(() => sample(NaN)).toThrow(RangeError);
  expect(() => sample(20)).toThrow(RangeError);
});

it("adds the workshop to the real guide and sheet beside the existing illustrations", () => {
  const id = "tyt-geo-ucgen-esitsizligi-031";
  const lesson = geometryFoundation031Guides.find(g => g.id === id)!;
  const paper = geometryFoundation031Sheets.find(s => s.topicId === "topic-" + id)!;
  expect(lesson.sections.map(s => s.title)).toContain("Bilinmeyen kenarı iki açık sınır arasında tut");
  expect(paper.sections.map(s => s.title)).toContain("Önce gerçek üçgen var mı?");
  expect([...lesson.sections, ...paper.sections].some(s => s.title === rodCompassTitle)).toBe(false);
  expect(rodCompassNote.appendSection).toBe(true);
  const html = renderToStaticMarkup(createElement(RodCompassFigure, { reference: true }));
  expect(html.match(/role="img"/g)).toHaveLength(3);
  expect(html.match(/<polygon/g)).toHaveLength(1);
  expect(html).not.toMatch(/<input|<button|NaN|Infinity/);
});
