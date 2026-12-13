import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import RailCutterFigure, { RailDrawing } from "../src/learning/RailCutterFigure";
import { anglePairs, onRay, readRails, type Point } from "../src/learning/railCutter";

const vector = (a:Point,b:Point) => ({ x:b.x-a.x, y:b.y-a.y });
const cross = (u:Point,v:Point) => u.x*v.y-u.y*v.x;
function separation(u:Point,v:Point) {
  return Math.atan2(Math.abs(cross(u,v)), u.x*v.x+u.y*v.y) * 180 / Math.PI;
}

it("168 çizimde ray ve çubuğun gerçek kesişiminden iki açı ve eşitlik ya da toplam okunur", () => {
  let count = 0;
  for (let theta=40; theta<=140; theta+=5) for (const tilt of [0,10] as const) for (const { key } of anglePairs) {
    const m = readRails(theta,tilt,key);
    const topRight = {x:1,y:0}, bottomRight = vector(m.lowerLeft,m.lowerRight);
    const rod = vector(m.rodEnd,m.rodTop);
    expect(cross(bottomRight,vector(m.lowerLeft,m.lower))).toBeCloseTo(0,8);
    expect(cross(rod,vector(m.rodEnd,m.lower))).toBeCloseTo(0,8);
    expect(cross(rod,vector(m.rodEnd,m.upper))).toBeCloseTo(0,8);
    expect(m.top.size).toBeCloseTo(separation(rod,topRight));
    const phi = separation(rod,bottomRight);
    expect(m.bottom.size).toBeCloseTo(key === "sameInside" ? 180-phi : phi);
    expect(key === "sameInside" ? m.sum === 180 : m.top.size === m.bottom.size).toBe(tilt === 0);
    // Sector midpoints give a check on the *location* of the two painted angles.
    const topInside = key === "alternateInside" || key === "sameInside";
    const bottomOutside = key === "alternateOutside";
    const topMid = onRay(m.upper,(m.top.start+m.top.end)/2,20);
    const bottomMid = onRay(m.lower,(m.bottom.start+m.bottom.end)/2,20);
    expect(topMid.y > m.upper.y).toBe(topInside);
    expect(cross(bottomRight,vector(m.lower,bottomMid)) > 0).toBe(bottomOutside);
    const side = (v:Point) => Math.sign(cross(rod,v));
    expect(side(vector(m.upper,topMid)) === side(vector(m.lower,bottomMid))).toBe(key === "corresponding" || key === "sameInside");
    for (const point of [m.upper,m.lower,m.rodTop,m.rodEnd,m.lowerLeft,m.lowerRight]) {
      expect(point.x).toBeGreaterThan(79); expect(point.x).toBeLessThan(365);
      expect(point.y).toBeGreaterThan(18); expect(point.y).toBeLessThan(210);
    }
    const svg = renderToStaticMarkup(createElement(RailDrawing,{ theta,tilt,pair:key }));
    expect(svg).toContain('d="' + m.top.fill + '" data-sector="upper" data-degrees="' + m.top.size + '"');
    expect(svg).toContain('d="' + m.bottom.fill + '" data-sector="lower" data-degrees="' + m.bottom.size + '"');
    count++;
  }
  expect(count).toBe(168);
});

it("dik kesende 90° + 90° verir, eğilen rayın gerçek etkisini hesaplar ve sınırı korur", () => {
  const m = readRails(90,0,"sameInside");
  expect(m.upper.x).toBeCloseTo(m.lower.x);
  expect(m.reading).toBe("90° + 90° = 180°");
  expect(readRails(65,10,"sameInside").reading).toBe("65° + 125° = 190°");
  expect(readRails(65,10,"alternateInside").reading).toBe("65° ≠ 55°");
  for (const angle of [39,141,NaN,Infinity]) expect(() => readRails(angle,0,"corresponding")).toThrow(RangeError);
});

it("çözümlü kağıdın yayları ve anlatımı aynı 65° ve 115° çiftini verir", () => {
  const sheet = renderToStaticMarkup(createElement(RailCutterFigure,{reference:true}));
  expect(sheet).toContain('data-sector="upper" data-degrees="65"');
  expect(sheet).toContain('data-sector="lower" data-degrees="115"');
  expect(sheet).toContain("65° + 115° = 180°");
  expect(sheet).not.toMatch(/<button|<input/);
});
