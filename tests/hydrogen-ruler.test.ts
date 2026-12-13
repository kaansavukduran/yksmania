import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import HydrogenRulerFigure from "../src/learning/HydrogenRulerFigure";
import {
  hydrogenLines, hydrogenReading, hydrogenRulerExample, hydrogenRulerSupplement, lineLabel, modelReading,
} from "../src/learning/hydrogenRuler";

describe("iki kayıtta aynı hidrojen çizgilerini okuma", () => {
  it("registers the four NIST air wavelengths within the observation window only", () => {
    expect(hydrogenLines.map(l => [l.nm, l.upper])).toEqual([[410.2, 6], [434.0, 5], [486.1, 4], [656.3, 3]]);
    for (let center = 401; center <= 679; center++) {
      const reading = hydrogenReading(center);
      expect(reading.high - reading.low).toBe(2);
      const matches = hydrogenLines.filter(l => Math.abs(l.nm - center) <= 1);
      expect(matches.length).toBeLessThanOrEqual(1);
      expect(reading.line).toEqual(matches[0]);
      if (reading.line) {
        expect(reading.emission).toContain(lineLabel(reading.line.nm));
        expect(reading.absorption).toContain(lineLabel(reading.line.nm));
      } else {
        expect(reading.emission).toContain("parlak çizgi yok");
        expect(reading.absorption).toContain("kesintisiz");
      }
    }
    expect(hydrogenReading(433).line?.nm).toBe(434);
    expect(hydrogenReading(432).line).toBeUndefined();
    expect(hydrogenReading(540).line).toBeUndefined();
  });

  it("pairs opposite transitions only at a measured line and keeps the model separate from the observation", () => {
    for (const line of hydrogenLines) {
      const nm = Math.round(line.nm);
      expect(modelReading(nm, "bohr")).toContain(`${line.upper} → 2`);
      expect(modelReading(nm, "bohr")).toContain(`2 → ${line.upper}`);
      expect(modelReading(nm, "rutherford")).toContain("yerini öngöremez");
    }
    expect(modelReading(540, "bohr")).toContain("hiçbiri yoktur");
    expect(modelReading(540, "rutherford")).toContain("bir kural yoktur");
  });

  it("draws independent paired traces at matching positions and reuses the readings on the worked sheet", () => {
    const lesson = renderToStaticMarkup(createElement(HydrogenRulerFigure));
    const paper = renderToStaticMarkup(createElement(HydrogenRulerFigure, { reference: true }));
    for (const html of [lesson, paper]) {
      const pairs = [...html.matchAll(/data-line="[^"]+"><line x1="([^"]+)".*?<line x1="([^"]+)"/g)];
      expect(pairs).toHaveLength(html === lesson ? 4 : 8);
      for (const pair of pairs) expect(pair[1]).toEqual(pair[2]);
    }
    expect(lesson).toContain('type="range"');
    expect(paper).toContain("486,1 nm konumunda parlak çizgi");
    expect(paper).toContain("Sürekli zemin pencerede kesintisiz");
    expect(paper).not.toMatch(/<(input|button)/);
    expect(hydrogenRulerSupplement.appendSection).toBe(true);
    expect(hydrogenRulerSupplement.examples).toEqual([hydrogenRulerExample]);
  });
});
