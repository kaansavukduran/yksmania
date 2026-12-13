import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import CrestTrackerFigure, { SpringFrame } from "../src/learning/CrestTrackerFigure";
import { crestTracker } from "../src/learning/crestTracker";

it("36 karede tepeyi ve boyalı halkayı çizimden ölçer, iki hızın yönünü bağımsız sınar", () => {
  for (const direction of ["sağa", "sola"] as const) for (const a of [3, 6] as const) {
    const sign = direction === "sağa" ? 1 : -1;
    for (let i=0; i<=8; i++) {
      const row = crestTracker(i, direction, a);
      const html = renderToStaticMarkup(createElement(SpringFrame, { row }));
      const samples = html.match(/data-spring="" points="([^"]+)"/)![1].split(" ").map(p => p.split(",").map(Number));
      const crest = Number(html.match(/data-crest="" transform="translate\(([\d.]+) 0\)"/)![1]);
      const [x, y] = html.match(/data-ring="" cx="([\d.]+)" cy="([\d.]+)"/)!.slice(1).map(Number);
      const column = (direction === "sağa" ? 30 : 150) + sign*i*15;
      expect(row.time).toBe(i/2);
      expect(row.velocity).toBe(sign*30);
      expect(row.crestX).toBe(column);
      expect(samples[column]).toEqual([crest, 122-8*a]);
      expect(x).toBe(138);
      expect(samples[60][1]).toBeCloseTo(y, 1);
      const displacement = (time: number) => sign*a*Math.sin(Math.PI*time/2);
      expect((122-y)/8).toBeCloseTo(displacement(i/2), 10);
      const slope = (displacement(i/2 + .00001) - displacement(i/2 - .00001))/.00002;
      expect(row.beadSpeedY).toBeCloseTo(slope, 7);
      const arrow = html.match(/data-motion="" transform="[^"]+scale\(1 (-?1)\)"/);
      if (Math.abs(slope) < 1e-6) expect(arrow).toBeNull();
      else expect(Number(arrow![1])).toBe(-Math.sign(slope));
    }
  }
});

it("aynı fotoğrafta ters yönleri ve genlik iki katına çıkınca halkanın süratini ayırır", () => {
  const first = crestTracker(0, "sağa", 6), reversed = crestTracker(0, "sola", 6);
  for (let x=0; x<=180; x++) expect(first.height(x)).toBeCloseTo(reversed.height(x), 10);
  expect(first.beadSpeedY).toBeCloseTo(-reversed.beadSpeedY, 10);
  expect(first.beadSpeedY).toBeCloseTo(2*crestTracker(0, "sağa", 3).beadSpeedY);
  expect(crestTracker(2, "sağa", 6).beadSpeedY).toBe(0);
  expect(crestTracker(6, "sağa", 6).beadSpeedY).toBe(0);
  for (const i of [-1, .5, 9, Infinity]) expect(() => crestTracker(i, "sola", 3)).toThrow(RangeError);
});

it("kağıtta ilk kareyi ve tepenin işaretle buluşmasını karşılaştırır", () => {
  const paper = renderToStaticMarkup(createElement(CrestTrackerFigure, { reference: true }));
  expect(paper.match(/data-ring=/g)).toHaveLength(2);
  expect(paper).toContain("Tepe 30 cm konumunda");
  expect(paper).toContain("Tepe 60 cm konumunda");
  expect(paper).toContain("Düşey hızı 0 cm/s");
  expect(paper).not.toMatch(/<input|<button/);
});
