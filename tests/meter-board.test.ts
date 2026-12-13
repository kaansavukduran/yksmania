import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import MeterBoardFigure from "../src/learning/MeterBoardFigure";
import { boardReading, meterDisplay, resistors, supply } from "../src/learning/meterBoard";

describe("4,5 V pil kutusu ve iki direnç", () => {
  it("keeps series current and divides the voltage drop in the resistance ratio", () => {
    const {equivalent,current,voltage} = boardReading("series");
    expect(equivalent).toBe(450);
    expect(current).toEqual({source:10,r1:10,r2:10});
    expect(voltage).toEqual({source:4.5,r1:1.5,r2:3});
    expect(voltage.r1+voltage.r2).toBe(supply);
  });
  it("keeps the same endpoints in parallel and measures total or individual current", () => {
    const {equivalent,current,voltage} = boardReading("parallel");
    expect(equivalent).toBe(100);
    expect(current).toEqual({source:45,r1:30,r2:15});
    expect(voltage).toEqual({source:4.5,r1:4.5,r2:4.5});
    expect(current.r1+current.r2).toBe(current.source);
    expect(meterDisplay("parallel","voltage","r1")).toBe("4,5 V");
    expect(meterDisplay("parallel","current","r2")).toBe("15 mA");
  });
  it("satisfies Ohm’s law on each component and conserves delivered power", () => {
    for (const wiring of ["series","parallel"] as const) {
      const {voltage,current,equivalent} = boardReading(wiring);
      expect(current.source*equivalent/1000).toBeCloseTo(supply,10);
      for (const site of ["r1","r2"] as const) {
        expect(current[site]*resistors[site]/1000).toBeCloseTo(voltage[site],10);
      }
      expect(voltage.r1*current.r1+voltage.r2*current.r2).toBeCloseTo(supply*current.source,10);
    }
  });
  it("puts the ideal instruments into the wire gaps and pairs both diagrams with worked readings", () => {
    const lesson = renderToStaticMarkup(createElement(MeterBoardFigure));
    const sheet = renderToStaticMarkup(createElement(MeterBoardFigure,{reference:true}));
    expect(lesson).toContain("Seri bağlantı. Ampermetre, Ana kol. Okuma 10 mA.");
    expect(lesson).toContain('x1="314" y1="68" x2="314" y2="121"');
    expect(lesson).toContain('x1="314" y1="149" x2="314" y2="166"');
    expect(sheet).toContain("Seri bağlantı. Voltmetre, R₂ · 300 Ω. Okuma 3 V.");
    expect(sheet).toContain('points="205,68 205,39 225,39"');
    expect(sheet).toContain("Paralel bağlantı. Ampermetre, R₂ · 300 Ω. Okuma 15 mA.");
    expect(sheet).toContain('x1="42" y1="115" x2="82" y2="115"');
    expect(sheet).toContain('x1="110" y1="115" x2="153" y2="115"');
    expect(sheet).not.toMatch(/<(input|button)/);
  });
});
