import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ApexRailFigure from "../src/learning/ApexRailFigure";
import { compareRails, maxHeight, maxX, minHeight, minX, railBase, railMeasurement } from "../src/learning/apexRail";

describe("Paralel raydaki tepe", () => {
  it("uses the area determinant at every grid point, including the two extensions", () => {
    for (let h=minHeight; h<=maxHeight; h++) {
      const first = railMeasurement(3,h);
      for (let x=minX; x<=maxX; x++) {
        const sample = railMeasurement(x,h);
        // Signed area from the two vectors C→A and C→B.
        const cross = (-x)*(-h)-(-h)*(railBase-x);
        expect(sample.area).toBe(Math.abs(cross)/2);
        expect(sample.area).toBe(first.area);
        if (x!==3) expect(compareRails(first,sample)).toContain(`alan ${first.area} cm² kaldı`);
      }
    }
    expect(railMeasurement(-2,4).foot).toBe("H, A’nın 2 cm solunda.");
    expect(railMeasurement(0,4).foot).toBe("H ile A çakışıyor.");
    expect(railMeasurement(8,4).foot).toBe("H ile B çakışıyor.");
    expect(railMeasurement(10,4).foot).toBe("H, B’nin 2 cm sağında.");
  });
  it("compares against the student's chosen measurement in either direction", () => {
    const outside = railMeasurement(10,4);
    const raised = railMeasurement(10,6);
    expect(compareRails(outside,outside)).toContain("aynı noktada");
    expect(compareRails(outside,raised)).toBe("Dik yükseklik 2 cm arttı. Alan 8 cm² arttı.");
    expect(compareRails(raised,railMeasurement(-1,2))).toBe("Dik yükseklik 4 cm azaldı. Alan 16 cm² azaldı.");
  });
  it("rejects stops outside the ruler and unsupported fractional coordinates", () => {
    for (const [x,h] of [[-3,4],[11,4],[0,1],[0,7],[0,4.5],[1.5,3],[NaN,4]]) {
      expect(()=>railMeasurement(x,h)).toThrow(RangeError);
    }
  });
  it("places the worked exterior altitude to scale and reports the two independent changes", () => {
    const lesson = renderToStaticMarkup(createElement(ApexRailFigure));
    const sheet = renderToStaticMarkup(createElement(ApexRailFigure,{reference:true}));
    expect(lesson.match(/type="range"/g)).toHaveLength(2);
    expect(lesson).toContain("8 × 4 / 2 = 16 cm²");
    expect(lesson).toContain('points="78,165 238,165 138,85"');
    expect(sheet).toContain('points="78,165 238,165 278,85"');
    expect(sheet).toContain('x1="278" x2="278" y1="85" y2="165"');
    expect(sheet).toContain("8 × 6 / 2 = 24 cm²");
    expect(sheet).toContain("Alan 8 cm² arttı.");
    expect(sheet).not.toMatch(/<(input|button)/);
  });
});
