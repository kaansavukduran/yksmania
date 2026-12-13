import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import AppleLabelFigure from "../src/learning/AppleLabelFigure";
import { appleItems, appleLabelExample, appleLabelSupplement, applePurposes, appleRows, labelFeedback, sampleReading, type LabelPurpose } from "../src/learning/appleLabel";

describe("elma dolgusu etiketindeki bileşen ve işlev", () => {
  it("keeps each code, role, observation and sample unit together", () => {
    expect(appleItems.map(k => [appleRows[k].code, appleRows[k].name, appleRows[k].purpose])).toEqual([
      ["E 440", "Pektin", "gel"], ["E 330", "Sitrik asit", "acidity"], ["E 300", "Askorbik asit", "oxidation"],
    ]);
    expect([true, false].map(p => sampleReading("pectin", p))).toEqual(["28 mm yayılma çapı", "46 mm yayılma çapı"]);
    expect([true, false].map(p => sampleReading("citric", p))).toEqual(["pH 3,2", "pH 3,8"]);
    expect([true, false].map(p => sampleReading("ascorbic", p))).toEqual(["Esmerleşen bölge: 2 / 8", "Esmerleşen bölge: 6 / 8"]);
  });
  it("grounds all nine choices in their own observation and names the class only when it matches", () => {
    for (const item of appleItems) {
      const row = appleRows[item];
      for (const purpose of Object.keys(applePurposes) as LabelPurpose[]) {
        const feedback = labelFeedback(item, purpose);
        if (purpose === row.purpose) expect(feedback).toBe(`${row.code} · ${row.category}. ${row.conclusion}`);
        else {
          expect(feedback).toContain("yeniden seç");
          expect(feedback).not.toContain(row.conclusion);
        }
      }
    }
  });
  it("prints six sample drawings with two diameters, two pH markers and the exact brown-region counts", () => {
    const sheet = renderToStaticMarkup(createElement(AppleLabelFigure, { reference: true }));
    const lesson = renderToStaticMarkup(createElement(AppleLabelFigure));
    expect(sheet.match(/<svg /g)).toHaveLength(6);
    expect(sheet).toContain('data-diameter="28"');
    expect(sheet).toContain('data-diameter="46"');
    expect(sheet).toContain('data-ph="3.2"');
    expect(sheet).toContain('data-ph="3.8"');
    const fills = sheet.split("</svg>").filter(s => s.includes("data-brown")).map(s => s.match(/data-brown="true"/g)?.length);
    expect(fills).toEqual([2, 6]);
    expect(sheet).not.toContain("<button");
    expect(lesson).toContain("Bu üründe hangi amaçla kullanılmış?");
    expect(appleLabelSupplement.examples).toEqual([appleLabelExample]);
    expect(appleLabelSupplement.appendSection).toBe(true);
  });
});
