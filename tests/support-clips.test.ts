import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { evidence, readSupports, type ClipId } from "../src/learning/supportClips";
import { SupportRack } from "../src/learning/SupportRack";

describe("Yardımcı düşüncenin son dayanağı", () => {
  const cases: [ClipId[], ClipId[], ClipId[]][] = [
    [[], ["I","II"], ["III"]],
    [["I"], ["II"], ["III"]],
    [["II"], ["I"], ["III"]],
    [["III"], ["I","II"], []],
    [["I","II"], [], ["III"]],
    [["I","III"], ["II"], []],
    [["II","III"], ["I"], []],
    [["I","II","III"], [], []],
  ];
  for (const [removed, evening, books] of cases) {
    it("çıkan cümleler " + (removed.join(", ") || "yok"), () => {
      const reading = readSupports(removed);
      expect(reading.plates.map(p => p.clips)).toEqual([evening, books]);
      expect(reading.count).toBe(Number(evening.length > 0) + books.length);
      expect(reading.kept.map(s => s.id)).toEqual([...evening, ...books]);
      const html = renderToStaticMarkup(createElement(SupportRack, { reading }));
      expect(html).toContain('aria-label="' + reading.description + '"');
      expect(html.match(/data-held="0"/g)?.length ?? 0).toBe(2 - reading.count);
      expect(html.match(/data-up="true"/g)?.length ?? 0).toBe(2 * removed.length);
      expect(html).not.toMatch(/NaN|undefined|Infinity/);
      if (evening.length === 1) {
        const hour = evening[0] === "I" ? "22.00" : "21.00";
        expect(evidence.find(s => s.id === evening[0])?.text).toContain(hour);
        expect(reading.reasons[0]).toContain(hour);
      }
      if (!books.length) expect(reading.reasons[1]).toContain("hiç verilmediği de çıkarılamaz");
    });
  }
});
