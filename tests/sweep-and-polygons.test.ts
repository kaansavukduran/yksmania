import { expect, it } from "vitest";
import { osymRows } from "../src/learning/osym";
import { angleAt, dist } from "../src/learning/sectionFigures/figureKit";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import {
  polygonAngles, polygonExampleTitle, polygonFigure, polygonTitle, sweepArea, sweepExampleTitle, sweepFigure, sweepTitle,
} from "../src/learning/sweepAndPolygons";

it("keeps the inner and outer arcs on the two blade radii across the angle range", () => {
  expect(sweepArea(120)).toEqual({ areaPi: 8, glassShare: 0.5 });
  expect(sweepArea(180)).toEqual({ areaPi: 12, glassShare: 0.75 });
  for (const degrees of [30, 90, 120, 180]) {
    const region = sweepFigure.draw(degrees, 0).els.filter((element) => element.k === "poly")[1];
    expect(region.ps).toHaveLength(98);
    expect(region.ps.slice(0, 49).every(([x, y]) => Math.abs(Math.hypot(x, y) - 5) < 1e-10)).toBe(true);
    expect(region.ps.slice(49).every(([x, y]) => Math.abs(Math.hypot(x, y) - 1) < 1e-10)).toBe(true);
  }
});

it("derives the displayed angle from the drawn regular polygons", () => {
  for (let sides = 6; sides <= 12; sides++) {
    const [outer, inner] = polygonFigure.draw(sides, 2).els.filter((element) => element.k === "poly");
    const [u, v, w, next] = outer.ps;
    const j = inner.ps[2];
    const angles = polygonAngles(sides);
    expect(inner.ps.slice(0, 2)).toEqual([u, v]);
    expect(dist(v, j)).toBeCloseTo(dist(v, w));
    expect(angleAt(v, w, j)).toBeCloseTo(angles.apex);
    expect(angleAt(w, v, j)).toBeCloseTo(angles.base);
    expect(angleAt(w, j, next)).toBeCloseTo(angles.remaining);
  }
  expect(polygonAngles(9)).toMatchObject({ apex: 32, base: 74, remaining: 66 });
});

it("keeps original source keys and connects both worked examples to their sheet", () => {
  const rows = osymRows.filter(({ y, e, test, q }) => y === 2018 && e === "TYT" && test === "Temel Matematik" && [36, 37].includes(q));
  expect(rows.map(({ q, a, physicalPage, topic }) => [q, a, physicalPage, topic])).toEqual([
    [36, "A", 32, "topic-tyt-geo-daire-040"],
    [37, "B", 32, "topic-tyt-geo-cokgenler-032"],
  ]);
  expect(rows[0].skill).toContain("yarım daire alanının yarısına");
  const sheetCases = [
    ["topic-tyt-geo-daire-040", sweepExampleTitle, sweepTitle],
    ["topic-tyt-geo-cokgenler-032", polygonExampleTitle, polygonTitle],
  ];
  for (const [topic, example, figure] of sheetCases) {
    const sheet = studyCheatSheet(topic);
    expect(sheet?.sections.some(({ title }) => title === figure)).toBe(true);
    expect(sheet?.examples.find(({ title }) => title === example)?.stepFigures).toContain(figure);
  }
});
