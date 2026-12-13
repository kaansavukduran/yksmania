import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { caliperExample, caliperTitle } from "../src/learning/rootCaliper";
import { firstTile, measureSquare } from "../src/learning/rootMeasurement";
import { TileGauge } from "../src/learning/TileGauge";
import RootCaliperFigure from "../src/learning/RootCaliperFigure";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";

describe("Karekök cetveli", () => {
  it("her alanda santimetrekareyi milimetrekareye çevirip bütün çizgileri tam sayıyla sınar", () => {
    for (let area = 1; area <= 25; area++) for (const tiled of [false, true]) {
      const total = tiled ? 4 * area : area;
      const ticks = Array.from({ length: 101 }, (_, k) => k);
      const lower = ticks.filter(k => k*k <= 100*total).at(-1)!;
      for (const mark of ticks) {
        const row = measureSquare({ area, tiled, mark });
        expect(row.total).toBe(total);
        expect(row.target).toBe(lower);
        expect(row.hit).toBe(mark*mark === 100*total);
        expect(row.hit || row.bracket).toBe(mark === lower);
      }
      const row = measureSquare({ area, tiled, mark: lower });
      const svg = renderToStaticMarkup(createElement(TileGauge, { row }));
      const lengths = Array.from(svg.matchAll(/data-ceramic="(\d+)" width="([\d.]+)" height="([\d.]+)"/g));
      expect(lengths).toHaveLength(tiled ? 4 : 1);
      for (const [,value,width,height] of lengths) {
        expect(Number(value)).toBe(area);
        expect(Number(width)).toBe(Number(height));
        expect(Number(width) * Number(height) / (30 * 30)).toBeCloseTo(area, 10);
      }
      expect(svg).toContain('data-mm="' + lower + '"');
      expect(row.side).toBeCloseTo((tiled ? 2 : 1) * Math.sqrt(area), 12);
    }
  });
  it("yaklaşık ölçüyü tam kökten ayırır, sınır dışı seçimi reddeder", () => {
    expect(measureSquare(firstTile).proof).toContain("sağa taşı");
    expect(measureSquare({ ...firstTile, mark: 32 }).proof).toContain("sola taşı");
    expect(measureSquare({ ...firstTile, tiled: true, mark: 63 })).toMatchObject({ exact: "2√10", bracket: true });
    expect(measureSquare({ area: 25, tiled: true, mark: 100 })).toMatchObject({ exact: "10", hit: true });
    for (const area of [0, 26, 2.1, NaN]) expect(() => measureSquare({ ...firstTile, area })).toThrow(RangeError);
    for (const mark of [-1, 101]) expect(() => measureSquare({ ...firstTile, mark })).toThrow(RangeError);
  });
  it("dersi ve kağıdı aynı çözümlü örnekle açar", () => {
    const guide = studyGuide("koklu-sayilar")!;
    const sheet = studyCheatSheet("detail-208")!;
    expect(guide.sections.filter(s => s.figureTitle === caliperTitle)).toHaveLength(1);
    expect(sheet.sections.filter(s => s.figureTitle === caliperTitle)).toHaveLength(1);
    expect(guide.examples).toContain(caliperExample);
    expect(sheet.examples.map(e => e.title)).toContain(caliperExample.title);
    const html = renderToStaticMarkup(createElement(RootCaliperFigure, { reference: true }));
    expect(html.match(/<svg/g)).toHaveLength(2);
    expect(html).toContain('data-mm="31"');
    expect(html).toContain('data-mm="63"');
    expect(html).not.toMatch(/<input|<button/);
  });
});
