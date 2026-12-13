import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { firstFit, fitAngles, sector } from "../src/learning/angleFit";
import AngleFitFigure, { CornerDrawing } from "../src/learning/AngleFitFigure";

it("121 üçgende kenarlardan ölçülen açılar ve yarım tur dönen yayların sınırları uyuşur", () => {
  const arc = (from: number, size: number) => {
    const parts = sector(from, size).split(" ");
    return [Number(parts[2].slice(1)), Number(parts[3]), Number(parts[9]), Number(parts[10])];
  };
  for (let b = 25; b <= 75; b += 5) for (let c = 25; c <= 75; c += 5) {
    const { A, B, C, angles } = fitAngles({ ...firstFit, b, c });
    const sideB = Math.hypot(A.x - B.x, A.y - B.y);
    const sideC = Math.hypot(A.x - C.x, A.y - C.y);
    const apex = Math.acos((sideB**2 + sideC**2 - (C.x-B.x)**2) / (2*sideB*sideC));
    expect(angles.A).toBeCloseTo(apex * 180 / Math.PI, 9);
    expect(angles.B).toBeCloseTo(b, 9);
    expect(angles.C).toBeCloseTo(c, 9);
    expect(angles.A + b + c).toBeCloseTo(180, 9);
    expect(A.y).toBeLessThan(222 - 33);
    expect(A.y).toBeGreaterThan(33);
    expect(A.x).toBeGreaterThan(45);
    expect(A.x).toBeLessThan(295);
    const [ax, ay, dx, dy] = arc(angles.C, angles.A);
    const [bx, by, leftX, leftY] = arc(-angles.B, angles.B);
    const [rightX, rightY, cx, cy] = arc(-180, angles.C);
    expect(leftX).toBe(33);
    expect(rightX).toBe(-33);
    expect(Math.abs(leftY) + Math.abs(rightY)).toBe(0);
    expect(Math.hypot(ax + cx, ay + cy)).toBeCloseTo(0, 5);
    expect(Math.hypot(dx + bx, dy + by)).toBeCloseTo(0, 5);
    for (const left of [false,true]) for (const right of [false,true]) {
      const row = fitAngles({ b,c,left,right });
      expect(row.gap).toBe((left ? 0 : b) + (right ? 0 : c));
      const html = renderToStaticMarkup(createElement(CornerDrawing, { row }));
      expect(html.match(/rotate\(180deg\)/g)?.length ?? 0).toBe(Number(left) + Number(right));
      expect(html).not.toMatch(/NaN|Infinity/);
    }
  }
});

it("sıfır veya tanımsız açıları reddeder", () => {
  for (const wrong of [0,24,76,90,35.5,Infinity,NaN]) {
    expect(() => fitAngles({ ...firstFit, b: wrong })).toThrow(RangeError);
    expect(() => fitAngles({ ...firstFit, c: wrong })).toThrow(RangeError);
  }
});

it("kağıtta iki kopya da yerine oturur", () => {
  const html = renderToStaticMarkup(createElement(AngleFitFigure, { reference: true }));
  expect(html.match(/data-placed="true"/g)).toHaveLength(2);
  expect(html).toContain("35° + 90° + 55°");
  expect(html).not.toMatch(/<input|<button/);
});
