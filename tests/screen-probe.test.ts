import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { edges, screenProbe } from "../src/learning/screenProbe";
import ScreenProbeFigure, { ScreenSketch } from "../src/learning/ScreenProbeFigure";

it("17 kaynak boyunda sınır doğruları gerçekten kart kenarından geçer ve perde ölçüsüyle buluşur", () => {
  for (let d = 0; d <= 16; d++) for (const edge of edges) {
    const row = screenProbe(d,0,edge);
    expect(row.umbra).toBe(Math.max(0,12-d));
    expect(row.penumbra+row.umbra).toBe(12+d);
    expect(row.rays).toHaveLength((edge === edges[0] ? 2 : 1)*(d ? 2 : 1));
    for (const ray of row.rays) {
      expect((ray.start+ray.end)/2).toBe(ray.edge);
      expect(Math.abs(ray.edge)).toBe(3);
      const signedSpan = 2*ray.end*Math.sign(ray.edge);
      // The lower ray reaching the centre produces -0 in JavaScript.
      expect(signedSpan === 0 ? 0 : signedSpan).toBe(ray.cross ? row.total : row.rawUmbra);
    }
  }
});

it("1105 gözlemde kaynak parçalarının yolu, örtülü aralık ve görünürlük örtüşür", () => {
  for (let d = 0; d <= 16; d++) for (let p = -16; p <= 16; p += .5) {
    const row = screenProbe(d,p);
    if (!d) {
      expect(row.reading).toContain(Math.abs(p) === 6 ? "Keskin sınır" : Math.abs(p) < 6 ? "Tam gölge" : "Aydınlık");
      continue;
    }
    // Midpoints of half-centimetre source segments, independently traced to p.
    let covered = 0;
    for (let s = .25-d/2; s < d/2; s += .5) if (Math.abs((s+p)/2) < 3) covered += .5;
    expect(row.high-row.low).toBe(covered);
    expect(row.reading.startsWith("Yarı gölge")).toBe(covered > 0 && covered < d);
  }
  expect(screenProbe(12,0).reading).toContain("tek bir nokta");
  expect(screenProbe(16,0).reading).toContain("iki ucu");
  for (const [s,p] of [[-1,0],[17,1],[4,16.5],[4,NaN],[4,.2]]) expect(() => screenProbe(s,p)).toThrow(RangeError);
});

it("aynı kenarı izlerken statik kağıtta ve derste aynı üst yarı görünür", () => {
  const row = screenProbe(8,6,"Üst kenar");
  expect([row.low,row.high]).toEqual([-4,0]);
  const graph = renderToStaticMarkup(createElement(ScreenSketch, {row}));
  expect(graph.match(/data-ray=/g)).toHaveLength(2);
  expect(graph).toContain('data-sight="0"');
  const html = renderToStaticMarkup(createElement(ScreenProbeFigure, {reference:true}));
  expect(html).toContain("sadece üst bölümü");
  expect(html).toContain("Tam gölge 4 cm. Yarı gölge toplamı 16 cm.");
  expect(html).not.toMatch(/<input|<button/);
});
