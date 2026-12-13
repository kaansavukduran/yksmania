import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { it, expect } from "vitest";
import { sectorCounts, sectorStrip } from "../src/learning/sectorStrip";
import SectorStripFigure, { SectorSketch } from "../src/learning/SectorStripFigure";
import { geometryFiguresCircle040 } from "../src/learning/sectionFigures/geometryFiguresCircle040";

it("25 çizimde aynı dilimler yan yana oturur ve yayın kirişe uzaklığı azalır", () => {
  for (let r = 2; r <= 6; r++) {
    let previous = r;
    for (const n of sectorCounts) {
      const row = sectorStrip(r,n);
      expect(row.angle*n).toBe(360);
      expect(row.arcPi*n).toBe(2*r);
      expect(row.piecePi*n).toBe(r**2);
      expect(row.sagitta).toBeLessThan(previous);
      expect(row.sagitta).toBeGreaterThan(0);
      previous = row.sagitta;
      for (let i = 0; i < n; i++) {
        const tip = row.pieces[i], next = row.pieces[i+1];
        expect((Math.abs(tip.x)+row.halfChord)*15).toBeLessThan(180);
        if (!next) continue;
        expect(next.rotation).not.toBe(tip.rotation);
        expect(Math.hypot(next.x-tip.x,next.y-tip.y)).toBeCloseTo(r,10);
        expect(next.x).toBeCloseTo(tip.x+row.halfChord,10);
        expect(next.y).toBeCloseTo(tip.y+(tip.rotation ? 1 : -1)*row.height,10);
      }
      const svg = renderToStaticMarkup(createElement(SectorSketch, { row, compare:true }));
      expect(svg.match(/data-sector=/g)).toHaveLength(n);
      expect(svg.match(/<path d="M0 0 L/g)).toHaveLength(2*n);
      expect(svg).not.toMatch(/NaN|Infinity/);
    }
  }
});

it("eski şeklin her çift sayılı dizilişinde yay uçları komşu merkezle çakışır", () => {
  const old = geometryFiguresCircle040["tyt-geo-daire-040"]["Daire alanını dilimlerden kur"];
  for (let n = 4; n <= 24; n += 2) {
    const shapes = old.draw(n,0).els.filter(el => el.k === "poly");
    expect(shapes).toHaveLength(n);
    for (let i = 0; i < n-1; i++) {
      const a = shapes[i].ps, b = shapes[i+1].ps;
      const j = i%2 ? a.length-1 : 1;
      for (const dim of [0,1]) {
        expect(a[j][dim]).toBeCloseTo(b[0][dim],10);
        expect(b[j][dim]).toBeCloseTo(a[0][dim],10);
      }
    }
  }
});

it("çözümlü örnek sekiz eş dilimle sabittir ve geçersiz ölçü kabul edilmez", () => {
  for (const [r,n] of [[0,4],[7,4],[3.5,8],[4,3],[4,256]]) expect(() => sectorStrip(r,n)).toThrow(RangeError);
  const html = renderToStaticMarkup(createElement(SectorStripFigure, { reference:true }));
  expect(html.match(/data-sector=/g)).toHaveLength(8);
  expect(html).toContain("Yayı π cm, alanı 2π cm²");
  expect(html).toContain("16π cm²");
  expect(html).not.toMatch(/<input|<button/);
});
