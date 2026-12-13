import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import PrismDialFigure from "../src/learning/PrismDialFigure";
import { angleText, prismColors, prismDialExample, prismDialSupplement, prismVertices, traceDial, type Point } from "../src/learning/prismDial";

const radians = Math.PI / 180;
const sin = (deg: number) => Math.sin(deg * radians);

function onSegment(p: Point, a: Point, b: Point) {
  const dx = p.x - a.x, dy = p.y - a.y;
  const ex = b.x - a.x, ey = b.y - a.y;
  expect(dx * ey - dy * ex).toBeCloseTo(0, 10);
  const fraction = (dx * ex + dy * ey) / (ex * ex + ey * ey);
  expect(fraction).toBeGreaterThan(0);
  expect(fraction).toBeLessThan(1);
}

describe("döner prizma tablası", () => {
  it("honors both interfaces and hits the actual rotating faces at each dial detent", () => {
    for (let turn = -20; turn <= 5; turn++) {
      const [left, top, right] = prismVertices(turn);
      onSegment({ x: 0, y: 0 }, left, top);
      for (const color of ["red", "violet"] as const) {
        const r = traceDial(turn, color);
        const n = prismColors[color].index;
        expect(n * sin(r.internalEntry)).toBeCloseTo(sin(30 - turn), 10);
        expect(r.internalEntry + r.internalExit).toBeCloseTo(60, 10);
        onSegment(r.contact, top, right);
        const heading = Math.atan2(r.end.y - r.contact.y, r.end.x - r.contact.x) / radians;
        if (r.exit === null) {
          expect(r.internalExit).toBeGreaterThan(r.critical);
          onSegment(r.end, left, right);
          // Angles on either side of the inward normal agree after reflection.
          expect(heading - (turn - 150)).toBeCloseTo(r.internalExit, 10);
        } else {
          expect(sin(r.exit)).toBeCloseTo(n * sin(r.internalExit), 10);
          expect(heading).toBeCloseTo(turn + 30 - r.exit, 10);
          expect(heading).toBeCloseTo(-r.deviation!, 10);
        }
      }
    }
  });

  it("crosses from two exits through one to none and keeps the grazing ray at the exact critical angle", () => {
    expect(angleText(traceDial(-10, "red").exit!)).toBe("58,5°");
    expect(angleText(traceDial(-10, "violet").exit!)).toBe("62,9°");
    expect(angleText(traceDial(0, "red").exit!)).toBe("77,1°");
    expect(traceDial(0, "violet").exit).toBeNull();
    expect(traceDial(5, "red").exit).toBeNull();
    expect(traceDial(5, "violet").exit).toBeNull();
    for (const color of ["red", "violet"] as const) {
      const n = prismColors[color].index;
      const critical = Math.asin(1 / n) / radians;
      const turn = 30 - Math.asin(n * sin(60 - critical)) / radians;
      expect(traceDial(turn, color).exit).toBeCloseTo(90, 4);
      expect(traceDial(turn + .001, color).exit).toBeNull();
      expect(traceDial(turn - .001, color).exit).toBeLessThan(90);
    }
  });

  it("uses the same readings on the lesson and the two worked diagrams, with a separate appended example", () => {
    const lesson = renderToStaticMarkup(createElement(PrismDialFigure));
    const paper = renderToStaticMarkup(createElement(PrismDialFigure, { reference: true }));
    expect(lesson).toContain('type="range"');
    expect(lesson).toContain("Sağ yüzden çıkış açısı 62,9°.");
    expect(paper).toContain("Sağ yüzden çıkış açısı 62,9°.");
    expect(paper).toContain("Sağ yüzden çıkış açısı 77,1°.");
    expect(paper).toContain("Mor. Sağ yüzde tam yansıma.");
    expect(paper.match(/<svg /g)).toHaveLength(2);
    expect(paper).not.toMatch(/<(input|button)/);
    expect(prismDialSupplement.examples).toEqual([prismDialExample]);
    expect(prismDialSupplement.appendSection).toBe(true);
    expect(prismDialExample.steps[1].explanation).toContain(angleText(traceDial(0, "violet").internalExit));
  });
});
