import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { kiteTitle, readKite, transferCases } from "../src/learning/kiteVoice";
import { KiteStage } from "../src/learning/KiteStage";
import KiteVoiceFigure from "../src/learning/KiteVoiceFigure";
import { sectionInteractiveDiagrams } from "../src/learning/sectionFigures/registry";

describe("Yapandan etkilenene · uçurtma", () => {
  const cases = [
    ["Etken", true, "Ece uçurtmayı onardı.", "Gerçek özne", "Nesne", "onar-dı"],
    ["Etken", false, "Uçurtmayı onardı.", "Gizli özne", "Nesne", "onar-dı"],
    ["Edilgen", true, "Uçurtma Ece tarafından onarıldı.", "Örtülü özne", "Sözde özne", "onar-ıl-dı"],
    ["Edilgen", false, "Uçurtma onarıldı.", "Yapan bilgisi", "Sözde özne", "onar-ıl-dı"],
  ] as const;
  for (const [voice, named, sentence, actorRole, kiteRole, breakdown] of cases) {
    it(sentence, () => {
      const reading = readKite(voice, named);
      expect(reading).toMatchObject({ sentence, actorRole, kiteRole, breakdown });
      const html = renderToStaticMarkup(createElement(KiteStage, { scene: reading }));
      expect(html).toContain('aria-label="' + reading.description + '"');
      expect(html).toContain(">" + actorRole + "<");
      expect(html).toContain(">" + kiteRole + "<");
      expect(html).toContain("Yüklem · " + breakdown);
      expect(html.includes("M240 99C240 123 80 105 80 132")).toBe(voice === "Edilgen");
      expect(html.includes(">?</text>")).toBe(!named);
      if (!named) expect(JSON.stringify(reading) + html).not.toContain("Ece");
      if (voice === "Edilgen") {
        expect(html).not.toContain(">Nesne<");
        expect(reading.reason).toContain(named ? "zarf tümlecidir" : "çıkarılamaz");
      }
      expect(html).not.toMatch(/undefined|NaN|Infinity/);
    });
  }
  it("bağımsız alıştırmada geçişsiz fiilin edilgenini de kapsar", () => {
    expect(transferCases.map(c => [c.text, c.subject])).toEqual([
      ["Afişi astık.", "Gizli özne"], ["Afiş asıldı.", "Sözde özne"], ["Bu odada erken uyundu.", "Özne yok"],
    ]);
    const lesson = renderToStaticMarkup(createElement(KiteVoiceFigure, {}));
    expect(lesson.match(/<select/g)).toHaveLength(3);
    expect(lesson).not.toContain("Uyumak geçişsizdir.");
  });
  it("ders çizimi ve kağıt karşılaştırması bağlı kalır", () => {
    expect(sectionInteractiveDiagrams["fiilde-cati"][kiteTitle]).toBe(KiteVoiceFigure);
    const html = renderToStaticMarkup(createElement(KiteVoiceFigure, { reference: true }));
    expect(html.match(/<svg/g)).toHaveLength(2);
    expect(html).toContain("Ece uçurtmayı onardı.");
    expect(html).toContain("Uçurtma onarıldı.");
    expect(html).toContain("sözde özne de yoktur.");
    expect(html).not.toMatch(/<button|<select/);
  });
});
