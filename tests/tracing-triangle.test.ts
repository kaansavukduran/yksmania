import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import TracingTriangleFigure, {
  TracingBoard,
} from "../src/learning/TracingTriangleFigure";
import {
  readTrace,
  toBoard,
  type TracePoint,
} from "../src/learning/tracingTriangle";

function centroid(points: readonly TracePoint[]) {
  return {
    x: points.reduce((s, p) => s + p.x, 0) / 3,
    y: points.reduce((s, p) => s + p.y, 0) / 3,
  };
}

it("324 ayarda üç köşenin dönüşünü, 3-4-5 kenarlarını, açıları, alanı ve çizim sınırlarını doğrular", () => {
  let count = 0;
  for (let slide = 0; slide <= 8; slide++)
    for (let turn = 0; turn < 360; turn += 30)
      for (const scale of [0.5, 1, 1.5] as const) {
        const m = readTrace({ slide, turn, scale });
        const center = centroid(m.copy);
        expect(center.x).toBeCloseTo(4 / 3 + slide, 8);
        expect(center.y).toBeCloseTo(1, 8);
        expect(m.congruent).toBe(scale === 1);
        expect(m.samePlace).toBe(scale === 1 && slide === 0 && turn === 0);
        for (const [i, deg] of [
          90,
          (Math.atan(3 / 4) * 180) / Math.PI,
          (Math.atan(4 / 3) * 180) / Math.PI,
        ].entries()) {
          expect(m.copyMeasures.angles[i]).toBeCloseTo(deg, 8);
          expect(m.originalMeasures.angles[i]).toBeCloseTo(deg, 8);
          expect(m.copyMeasures.sides[i]).toBeCloseTo([4, 5, 3][i] * scale, 8);
          const real = toBoard(m.copy[i]);
          expect(real.x).toBeGreaterThan(9);
          expect(real.x).toBeLessThan(350);
          expect(real.y).toBeGreaterThan(8);
          expect(real.y).toBeLessThan(178);
        }
        expect(m.copyMeasures.area).toBeCloseTo(6 * scale * scale, 8);
        const [a, b] = m.copy;
        const direction =
          ((Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI + 360) % 360;
        expect(direction).toBeCloseTo(turn, 7);
        const svg = renderToStaticMarkup(
          createElement(TracingBoard, { model: m }),
        );
        const coords = m.copy
          .map(toBoard)
          .map((p) => p.x + "," + p.y)
          .join(" ");
        expect(svg).toContain('data-outline="copy" points="' + coords + '"');
        count++;
      }
  expect(count).toBe(324);
});

it("merkez ve yön eşleştirildiğinde boyları farklı iki iz çakışmaz", () => {
  const large = readTrace({ slide: 0, turn: 0, scale: 1.5 });
  expect(centroid(large.original).x).toBeCloseTo(centroid(large.copy).x, 10);
  expect(large.samePlace).toBe(false);
  expect(large.congruent).toBe(false);
  for (const [i, point] of large.copy.entries())
    expect(point).not.toEqual(large.original[i]);
  const small = readTrace({ slide: 0, turn: 0, scale: 0.5 });
  expect(small.copyMeasures.area).toBeCloseTo(1.5);
});

it("çözümlü kağıtta döndürülmüş büyük kopyanın alanını ve karşılıklı kenarını gösterir", () => {
  const html = renderToStaticMarkup(
    createElement(TracingTriangleFigure, { reference: true }),
  );
  expect(html).toContain("6 × 4,5 ÷ 2 = 13,5 cm²");
  expect(html).toContain(
    '<th scope="row">BC / B′C′</th><td>5 cm</td><td>7,5 cm</td>',
  );
  expect(html).toContain("Kopya 6 cm sağda, dönüş 90°.");
  expect(html).not.toMatch(/<button|<input/);
});
