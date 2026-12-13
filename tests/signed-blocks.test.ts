import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { readBlocks, runTitle, signedTitle } from "../src/learning/signedBlocks";
import { SignedBlockStage } from "../src/learning/SignedBlockStage";
import { SignedParityFigure, ConsecutiveSumFigure } from "../src/learning/SignedBlocksFigure";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";

describe("İşaretli ardışık bloklar", () => {
  for (const step of [1, 2] as const) {
    it("adım " + step + " için 70 konumun her birinde çizilen birimler doğrudan toplamı verir", () => {
      for (let start = -6; start <= 3; start++) for (let count = 1; count <= 7; count++) {
        const row = readBlocks({ start, count, step });
        const list = Array.from({ length: count }, (_, i) => start + i * step);
        const direct = list.reduce((a, b) => a + b, 0);
        expect(row.sum).toBe(direct);
        expect(row.next).toBe(start + count * step);
        expect(row.sign).toBe(direct < 0 ? "Negatif" : direct > 0 ? "Pozitif" : "Ne pozitif ne negatif");
        expect(row.parity).toBe(Math.abs(direct % 2) === 1 ? "Tek" : "Çift");
        expect(row.oddIndexes.length % 2).toBe(Math.abs(direct % 2));
        expect(row.blocks.map(b => b.sign * (2*b.pairs + Number(b.odd)))).toEqual(list);
        const html = renderToStaticMarkup(createElement(SignedBlockStage, { row }));
        const units = Array.from(html.matchAll(/data-unit="(-?1)"/g), m => Number(m[1]));
        expect(units.length).toBe(list.reduce((a, b) => a + Math.abs(b), 0));
        expect(units.reduce((a, b) => a+b, 0)).toBe(direct);
        expect(html).toContain('aria-label="' + row.description + '"');
        expect(html).not.toMatch(/NaN|Infinity|undefined/);
      }
    });
  }
  it("sıfırı terim sayar ve geçersiz veriyi reddeder", () => {
    const row = readBlocks({ start: 0, count: 1, step: 2 });
    expect(row.sum).toBe(0);
    expect(row.parity).toBe("Çift");
    expect(row.blocks).toHaveLength(1);
    for (const count of [0, 1.5, 8, NaN]) expect(() => readBlocks({ start: 1, count, step: 1 })).toThrow(RangeError);
  });
  for (const [id, topic, title, Figure, total] of [
    ["tek-cift-isaret", "detail-195", signedTitle, SignedParityFigure, "−5"],
    ["ardisik-sayilar", "detail-196", runTitle, ConsecutiveSumFigure, "5"],
  ] as const) {
    it(id + " için ayrı bölüm ve sabit karşılaştırma", () => {
      expect(studyGuide(id)!.sections.filter(s => s.figureTitle === title)).toHaveLength(1);
      expect(studyCheatSheet(topic)!.sections.filter(s => s.figureTitle === title)).toHaveLength(1);
      const sheet = renderToStaticMarkup(createElement(Figure, { reference: true }));
      expect(sheet.match(/<svg/g)).toHaveLength(2);
      expect(sheet).toContain(" = " + total + "</strong>");
      expect(sheet).not.toMatch(/<button|<input/);
    });
  }
});
