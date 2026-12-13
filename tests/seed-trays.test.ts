import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { readTrays, wholeTrayTitle, shareTrayTitle } from "../src/learning/seedTrays";
import { SeedTrayStage } from "../src/learning/SeedTrayStage";
import { ShareTraysFigure, WholeTraysFigure } from "../src/learning/SeedTraysFigure";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";

describe("Altı eşit dolu kasa", () => {
  it("her seçimde tek tek çizilen fideleri sayar ve tam kasa koşulunu karşılaştırır", () => {
    for (const total of [12,18,24,30,36]) for (let sent = 0; sent <= 6; sent++) {
      const row = readTrays({ total, sent });
      const svg = renderToStaticMarkup(createElement(SeedTrayStage, { row }));
      const trays = svg.split('data-tray="').slice(1);
      expect(trays).toHaveLength(6);
      const counts = trays.map(t => t.match(/data-fide=/g)!.length);
      expect(counts).toEqual(Array(6).fill(total / 6));
      expect(trays.filter(t => t.startsWith("sent"))).toHaveLength(sent);
      expect(counts.slice(0, sent).reduce((a,b) => a + b, 0)).toBe(row.shipped);
      expect(counts.slice(sent).reduce((a,b) => a + b, 0)).toBe(row.left);
      expect(row.shipped + row.left).toBe(total);
      expect(row.shipped * 6).toBe(sent * total);
      expect(row.possible).toBe(total !== 30);
      expect(row.answer.startsWith("Sipariş tamam")).toBe(row.shipped === 12);
      expect(svg).toContain('aria-label="' + row.caption + '"');
    }
  });
  it("başlangıç ve sipariş koşullarıyla farklı bilinmeyenleri çözer", () => {
    expect([12,18,24,30,36].filter(total => readTrays({ total, sent: 2 }).left === 20)).toEqual([30]);
    expect([12,18,24,30,36].map(total =>
      [0,1,2,3,4,5,6].filter(sent => readTrays({ total, sent }).shipped === 12),
    )).toEqual([[6],[4],[3],[],[2]]);
    for (const total of [0,13,37,NaN]) expect(() => readTrays({ total, sent: 2 })).toThrow(RangeError);
    for (const sent of [-1,2.5,7]) expect(() => readTrays({ total: 24, sent })).toThrow(RangeError);
  });
  for (const [lesson, topic, title, Figure, trays] of [
    ["sayi-problemleri", "detail-210", wholeTrayTitle, WholeTraysFigure, 1],
    ["kesir-problemleri", "detail-211", shareTrayTitle, ShareTraysFigure, 2],
  ] as const) {
    it(lesson + " için çözümlü sabit örneği bağlar", () => {
      const guide = studyGuide(lesson)!;
      const sheet = studyCheatSheet(topic)!;
      expect(guide.sections.filter(s => s.figureTitle === title)).toHaveLength(1);
      expect(sheet.sections.filter(s => s.figureTitle === title)).toHaveLength(1);
      const last = guide.examples.at(-1)!;
      expect(sheet.examples.at(-1)).toMatchObject({ title: last.title, prompt: last.prompt, answer: last.answer + " " + last.check });
      const html = renderToStaticMarkup(createElement(Figure, { reference: true }));
      expect(html.match(/<svg/g)).toHaveLength(trays);
      expect(html.match(/data-fide=/g)).toHaveLength(trays === 1 ? 30 : 60);
      expect(html).not.toMatch(/<input|<button/);
    });
  }
});
