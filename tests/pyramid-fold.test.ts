import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import PyramidFoldFigure from "../src/learning/PyramidFoldFigure";
import { baseCorners, foldedFaces, projectPoint, pyramidCuts, type Point3 } from "../src/learning/pyramidFold";

function distance(a: Point3,b: Point3) {
  return Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
}

describe("Kare tabanlı piramidin açınımı ve iki kesiti", () => {
  it("hinges four congruent triangles rigidly about the same square", () => {
    for (const fold of [0,0.5,1] as const) {
      const faces = foldedFaces(fold);
      const tips = faces.map(f=>f[2].join(","));
      expect(new Set(tips).size).toBe(fold===1 ? 1 : 4);
      for (const [i,[a,b,tip]] of faces.entries()) {
        expect(a).toEqual(baseCorners[i]);
        expect(b).toEqual(baseCorners[(i+1)%4]);
        expect(distance(a,b)).toBe(6);
        expect(distance(a,tip)**2).toBeCloseTo(34,10);
        expect(distance(b,tip)**2).toBeCloseTo(34,10);
        const midpoint: Point3 = [(a[0]+b[0])/2,(a[1]+b[1])/2,0];
        expect(distance(midpoint,tip)).toBeCloseTo(5,10);
        for (const p of [a,b,tip]) {
          const [x,y] = projectPoint(p,fold);
          expect(x).toBeGreaterThan(4);
          expect(x).toBeLessThan(296);
          expect(y).toBeGreaterThan(4);
          expect(y).toBeLessThan(212);
        }
      }
    }
    expect(foldedFaces(0).map(f=>f[2])).toEqual([[0,-8,0],[8,0,0],[0,8,0],[-8,0,0]]);
    expect(foldedFaces(1).every(f=>f[2].join(",")==="0,0,4")).toBe(true);
  });
  it("cuts the four lateral edges at their midpoints and preserves square area ratio", () => {
    const points = pyramidCuts.parallel.points;
    for (const [i,[x,y,z]] of points.entries()) {
      expect([x,y,z]).toEqual([baseCorners[i][0]/2,baseCorners[i][1]/2,2]);
      expect(distance(points[i],points[(i+1)%4])).toBe(3);
    }
    expect(distance(points[0],points[1])**2).toBe(9);
    expect(pyramidCuts.parallel.calculation).toContain("9 cm²");
  });
  it("cuts through the true apex and opposite edge midpoints", () => {
    const [a,b,tip] = pyramidCuts.axial.points;
    expect(a).toEqual([-3,0,0]);
    expect(b).toEqual([3,0,0]);
    expect(tip).toEqual([0,0,4]);
    expect([distance(a,b),distance(a,tip),distance(b,tip)]).toEqual([6,5,5]);
    expect(distance(a,b)*tip[2]/2).toBe(12);
    expect(pyramidCuts.axial.calculation).toContain("12 cm²");
  });
  it("starts flat, shows no prediction answer and solves both cuts in the read-only sheet", () => {
    const lesson = renderToStaticMarkup(createElement(PyramidFoldFigure));
    const sheet = renderToStaticMarkup(createElement(PyramidFoldFigure,{reference:true}));
    expect(lesson.match(/data-face=/g)).toHaveLength(4);
    expect(lesson).toContain('aria-pressed="true">Açınım');
    expect(lesson).not.toContain("9 cm²");
    expect(lesson).not.toContain("12 cm²");
    expect(sheet.match(/data-face=/g)).toHaveLength(12);
    expect(sheet.match(/Kesite dik bakış:/g)).toHaveLength(2);
    expect(sheet).toContain("96 cm²");
    for (const cut of Object.values(pyramidCuts)) expect(sheet).toContain(cut.calculation);
    expect(sheet).not.toMatch(/<(button|input)/);
  });
});
