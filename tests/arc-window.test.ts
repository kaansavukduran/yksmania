import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import ArcWindowFigure, { ArcDrawing } from "../src/learning/ArcWindowFigure";
import {
  arcCenter,
  arcPoint,
  arcRadius,
  readArcWindow,
  upperArcs,
  type ArcPoint,
} from "../src/learning/arcWindow";

const sub = (a: ArcPoint, b: ArcPoint) => ({ x: a.x - b.x, y: a.y - b.y });
const dot = (a: ArcPoint, b: ArcPoint) => a.x * b.x + a.y * b.y;
const cross = (a: ArcPoint, b: ArcPoint) => a.x * b.y - a.y * b.x;
const angle = (u: ArcPoint, v: ArcPoint) =>
  (Math.atan2(Math.abs(cross(u, v)), dot(u, v)) * 180) / Math.PI;

it("40 konumda köşe ve seçili yayın kirişin karşı taraflarında olduğunu ve teğet-kiriş açısını gerçek vektörlerden denetler", () => {
  let total = 0;
  for (const upper of upperArcs)
    for (const side of ["upper", "lower"] as const)
      for (let position = 0; position < 5; position++) {
        const settings = { upper, side, position };
        const m = readArcWindow(settings);
        const cAngle = angle(sub(m.a, m.c), sub(m.b, m.c));
        const tangent = sub(m.tangentEnd, m.a),
          radius = sub(m.a, arcCenter);
        const measuredTangent = angle(tangent, sub(m.b, m.a));
        for (const point of [m.a, m.b, m.c]) {
          expect(
            Math.hypot(point.x - arcCenter.x, point.y - arcCenter.y),
          ).toBeCloseTo(arcRadius, 9);
        }
        expect(dot(tangent, radius)).toBeCloseTo(0, 8);
        expect(cAngle).toBeCloseTo(m.intercepted / 2, 8);
        expect(m.contact.degrees).toBeCloseTo(measuredTangent, 8);
        expect(m.sight.degrees).toBeCloseTo(cAngle, 8);
        expect(measuredTangent).toBeCloseTo(cAngle, 8);
        const midpoint = arcPoint(
          arcCenter,
          m.viewedSide === "upper" ? 90 : 270,
          arcRadius,
        );
        const chord = sub(m.b, m.a);
        expect(Math.sign(cross(chord, sub(midpoint, m.a)))).toBe(
          -Math.sign(cross(chord, sub(m.c, m.a))),
        );
        const sweep = m.viewedSide === "upper" ? 0 : 1;
        expect(m.arcPath).toContain(
          " A85 85 0 " + (m.intercepted > 180 ? 1 : 0) + " " + sweep + " ",
        );
        const labels = [m.first, m.last, m.atC].map((b) =>
          arcPoint(arcCenter, b, 110),
        );
        for (let i = 0; i < labels.length; i++) {
          const p = labels[i];
          expect(p.x).toBeGreaterThan(16);
          expect(p.x).toBeLessThan(334);
          expect(p.y).toBeGreaterThanOrEqual(20);
          expect(p.y).toBeLessThanOrEqual(240);
          for (const q of labels.slice(i + 1))
            expect(Math.hypot(p.x - q.x, p.y - q.y)).toBeGreaterThan(35);
        }
        for (const tangentVisible of [false, true]) {
          const html = renderToStaticMarkup(
            createElement(ArcDrawing, { settings, tangent: tangentVisible }),
          );
          expect(html).toContain(
            'data-arc="' + m.viewedSide + '" data-degrees="' + m.intercepted + '"',
          );
          expect(html.includes('data-tangent="' + m.angle + '"')).toBe(
            tangentVisible,
          );
        }
        total++;
      }
  expect(total).toBe(40);
});

it("aynı yay üzerinde açı sabit, köşe öteki yaya geçince iki ölçü bütünlerdir", () => {
  for (const upper of upperArcs) {
    const top = readArcWindow({ upper, side: "upper", position: 0 });
    const bottom = readArcWindow({ upper, side: "lower", position: 0 });
    const moved = readArcWindow({ upper, side: "upper", position: 4 });
    expect(top.c).not.toEqual(moved.c);
    expect(top.angle).toBe(moved.angle);
    expect(top.angle + bottom.angle).toBe(180);
    expect(top.angle === bottom.angle).toBe(upper === 180);
  }
  expect(() =>
    readArcWindow({ upper: 120, side: "lower", position: -1 }),
  ).toThrow(RangeError);
  expect(() =>
    readArcWindow({ upper: 181, side: "lower", position: 0 }),
  ).toThrow(RangeError);
});
it("çözümlü kağıt 240° yay üzerinde aynı 120° açıyı teğetle karşılaştırır", () => {
  const sheet = renderToStaticMarkup(
    createElement(ArcWindowFigure, { reference: true }),
  );
  expect(sheet).toContain('data-arc="lower" data-degrees="240"');
  expect(sheet).toContain('data-tangent="120"');
  expect(sheet).toContain("ACB = 240° ÷ 2 = 120°.");
  expect(sheet).not.toMatch(/<button|<input/);
});
