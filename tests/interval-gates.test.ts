import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { gateExample, gateReading, gateTitle, initialGates, tickValues } from "../src/learning/intervalGates";
import { GateStage } from "../src/learning/GateStage";
import IntervalGatesFigure from "../src/learning/IntervalGatesFigure";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";

describe("Aralıkta iki sınırı birlikte sınama", () => {
  it("324 durumda tam sayıları ve kesirli tanıkları doğrudan eşitsizlikle karşılaştırır", () => {
    expect(tickValues).toEqual([-4,-3,-2,-1,0,1,2,3,4]);
    for (const low of tickValues) for (const high of tickValues) {
      for (const lowClosed of [true, false]) for (const highClosed of [true, false]) {
        const row = gateReading({ low, high, lowClosed, highClosed });
        const fits = (n: number) => (lowClosed ? low <= n : low < n) && (highClosed ? n <= high : n < high);
        const middle = (low + high) / 2;
        expect(row.integers).toEqual(tickValues.filter(fits));
        expect(row.empty).toBe(!fits(middle));
        const html = renderToStaticMarkup(createElement(GateStage, { row }));
        expect(html.includes("data-interval")).toBe(!row.empty);
        expect(html.includes("data-midpoint")).toBe(low < high);
        const marks = Array.from(html.matchAll(/data-closed="(true|false)"/g), m => m[1] === "true");
        const ends = [lowClosed, highClosed];
        expect(marks).toEqual([...ends, ...(!fits(middle) ? [] : low === high ? [true] : ends)]);
        if (low < high) {
          const text = Number.isInteger(middle) ? String(middle) : String(low + high) + "/2";
          expect(row.midpoint).toBe(text.replace("-", "−"));
        }
      }
    }
  });
  it("tam sayısız aralığı, boş kümeyi ve bir elemanlı kümeyi ayırır", () => {
    expect(gateReading(initialGates)).toMatchObject({ integers: [], empty: false, midpoint: "1/2", notation: "(0, 1)" });
    expect(gateReading({ ...initialGates, high: 0 })).toMatchObject({ empty: true, notation: "∅" });
    expect(gateReading({ low: -2, high: -2, lowClosed: true, highClosed: true })).toMatchObject({ integers: [-2], notation: "{−2}" });
    for (const low of [-5, 1.25, NaN]) expect(() => gateReading({ ...initialGates, low })).toThrow(RangeError);
  });
  it("dersle kağıdın örneğini ve iki sabit karşılaştırma çizimini denetler", () => {
    const guide = studyGuide("basit-esitsizlikler")!;
    const sheet = studyCheatSheet("detail-204")!;
    expect(guide.sections.filter(s => s.figureTitle === gateTitle)).toHaveLength(1);
    expect(sheet.sections.filter(s => s.figureTitle === gateTitle)).toHaveLength(1);
    expect(guide.examples).toContain(gateExample);
    expect(sheet.examples.map(e => e.title)).toContain(gateExample.title);
    const html = renderToStaticMarkup(createElement(IntervalGatesFigure, { reference: true }));
    expect(html.match(/<svg/g)).toHaveLength(2);
    expect(html).toContain('data-interval="(0, 1)"');
    expect(html).toContain('data-interval="(0, 1]"');
    expect(html).not.toMatch(/<input|<button/);
  });
});
