import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { checkRoles, links, readFable, roles, voices } from "../src/learning/fableLinks";
import { FableStage } from "../src/learning/FableStage";
import FableLinksFigure from "../src/learning/FableLinksFigure";

describe("Baykuşun anlattığı masal", () => {
  for (const link of links) {
    for (const voice of voices) {
      it(link + " · " + voice, () => {
        const reading = readFable(link, voice);
        const svg = renderToStaticMarkup(createElement(FableStage, { scene: reading }));
        expect(reading.role).toBe(link === "fırça ile" ? "Edat" : "Bağlaç");
        expect(reading.sentence).toBe(readFable(link, "Ünlem yok").sentence);
        expect(reading.feeling).toBe(voice === "Eyvah!" ? "kaygı" : voice === "Yaşasın!" ? "sevinç" : null);
        expect(svg).toContain('aria-label="' + reading.description + '"');
        expect(svg.includes(">" + voice + "<")).toBe(voice !== "Ünlem yok");
        if (link === "fırça ile") {
          expect(reading.sentence).toBe("Sincap kapıyı fırça ile boyadı.");
          expect(svg).toContain(">Araç<");
          expect(svg).not.toContain(">Tavşan<");
        } else if (link === "ya da") {
          expect(reading.sentence).toBe("Sincap ya da tavşan kapıyı boyadı.");
          expect(svg).toContain(">Hangisi?<");
          expect(svg).not.toContain(">Boyayan<");
        } else {
          expect(reading.sentence).toBe("Sincap " + link + " tavşan kapıyı birlikte boyadılar.");
          expect(svg.match(/>Boyayan</g)).toHaveLength(2);
        }
        expect(svg).not.toMatch(/undefined|NaN|Infinity/);
      });
    }
  }
  it("yeni cümlede seslenmeyi, eş görevli adları ve aracı bağımsız denetler", () => {
    for (const a of roles) for (const b of roles) for (const c of roles) {
      expect(checkRoles([a, b, c]).map(p => p.correct)).toEqual([a === "Ünlem", b === "Bağlaç", c === "Edat"]);
    }
    const html = renderToStaticMarkup(createElement(FableLinksFigure, {}));
    expect(html).toContain("Kunduz ile köstebek dalları ip ile bağladılar.");
    expect(html).not.toContain("dikkatini çekiyor.");
  });
  it("kağıtta iki çözümlü durum ile seçenek uyarısı var", () => {
    const html = renderToStaticMarkup(createElement(FableLinksFigure, { reference: true }));
    expect(html.match(/<svg/g)).toHaveLength(2);
    expect(html).toContain("İkisi de boyadı");
    expect(html).toContain("Bir özne ve bir araç");
    expect(html).toContain("Boyayanı kesin olarak seçemeyiz.");
    expect(html).not.toMatch(/<button|<select/);
  });
});
