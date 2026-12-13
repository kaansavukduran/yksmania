import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { initialPulse, readPulse, stripPulseExample, stripPulseTitle } from "../src/learning/stripPulse";
import { Ribbons, PulseTrack } from "../src/learning/StripPulseStage";
import StripPulseFigure from "../src/learning/StripPulseFigure";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";

describe("Eş şerit ve ortak vuruş", () => {
  it("her uzunluk çifti için her aday boyu ve iki davulun her vuruşunu bağımsız tarar", () => {
    for (let a = 1; a <= 12; a++) for (let b = 1; b <= 12; b++) {
      const divisors = Array.from({ length: Math.min(a, b) }, (_, i) => i + 1)
        .filter(n => !(a % n) && !(b % n));
      for (let size = 1; size <= 12; size++) {
        const row = readPulse({ a, b, size, beat: 0 });
        expect(row.divisors).toEqual(divisors);
        expect(row.cuts.valid).toBe(divisors.includes(size));
        expect(row.cuts.optimal).toBe(divisors.at(-1) === size);
        expect(row.strips.map(s => s.full * size + s.rem)).toEqual([a, b]);
        if (row.cuts.valid) expect(row.cuts.separateCuts).toBe((a+b)/size - 2);
      }
      const left: number[] = [], right: number[] = [];
      let beat = 0;
      for (let t = 0; t <= a * b; t++) {
        if (t % a && t % b) continue;
        if (!(t % a)) left.push(t);
        if (!(t % b)) right.push(t);
        const row = readPulse({ a, b, size: 1, beat });
        expect(row.time).toBe(t);
        expect(row.strips.map(s => s.pulses)).toEqual([left, right]);
        const last = t > 0 && !(t % a) && !(t % b);
        expect(row.finished).toBe(last);
        if (last) {
          expect(row.period).toBe(t);
          expect(() => readPulse({ a, b, size: 1, beat: beat + 1 })).toThrow(RangeError);
          break;
        }
        beat++;
      }
    }
  });
  it("aday boyu, artanı ve iki ritmin ilk ortak vuruşunu çizime taşır", () => {
    const first = readPulse(initialPulse);
    const trial = renderToStaticMarkup(createElement(Ribbons, { row: first }));
    expect(trial.match(/data-piece="2"/g)).toHaveLength(7);
    expect(trial.match(/data-extra="1"/g)).toHaveLength(1);
    const last = readPulse({ ...initialPulse, size: 3, beat: 4 });
    const success = renderToStaticMarkup(createElement(Ribbons, { row: last }));
    expect(success.match(/data-piece="3"/g)).toHaveLength(5);
    expect(success).not.toContain("data-extra");
    const events = renderToStaticMarkup(createElement(PulseTrack, { row: last }));
    expect(events.match(/data-pulse="18"/g)).toHaveLength(2);
    expect(events).toContain(last.rhythm);
    expect(() => readPulse({ ...initialPulse, size: 0 })).toThrow(RangeError);
  });
  it("asıl ders ve kağıtta çözümü paylaşır, kaynak 034 dersini yinelemez", () => {
    const guide = studyGuide("ebob-ekok")!;
    const sheet = studyCheatSheet("detail-201")!;
    expect(guide.sections.filter(s => s.figureTitle === stripPulseTitle)).toHaveLength(1);
    expect(sheet.sections.filter(s => s.figureTitle === stripPulseTitle)).toHaveLength(1);
    expect(guide.examples).toContain(stripPulseExample);
    expect(sheet.examples.map(e => e.title)).toContain(stripPulseExample.title);
    expect(studyGuide("tyt-mat-ebob-ekok-kaynak-034")!.sections.some(s => s.figureTitle === stripPulseTitle)).toBe(false);
    const html = renderToStaticMarkup(createElement(StripPulseFigure, { reference: true }));
    expect(html.match(/<svg/g)).toHaveLength(3);
    expect(html).not.toMatch(/<input|<button/);
    expect(html).toContain("Başlangıçtan sonraki ilk ortak vuruş 18. saniyede.");
  });
});
