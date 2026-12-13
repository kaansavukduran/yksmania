import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { createElement } from "react";
import LedgerEvidenceFigure from "../src/learning/LedgerEvidenceFigure";
import { studyGuide } from "../src/learning/guides";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { cellValue, claims, ledgerLessonId, ledgerTopicId, ledgerTitle, readClaim, supportsPair, type Cell } from "../src/learning/ledgerEvidence";

const cells: Cell[] = [[0, 0], [0, 1], [1, 0], [1, 1], [2, 0], [2, 1]];

describe("Hafta sonu ödünç kayıtları", () => {
  it("appends the same workshop after the original reading on both surfaces", () => {
    const guide = studyGuide(ledgerLessonId)!;
    const sheet = studyCheatSheet(ledgerTopicId)!;
    for (const sections of [guide.sections, sheet.sections]) {
      const titles = sections.map(section => section.title);
      expect(titles).toContain("Veri okumanın başlangıcı");
      expect(titles.indexOf("Fark ve oran")).toBeGreaterThan(titles.indexOf("Veri okumanın başlangıcı"));
      expect(titles.filter(title => title === ledgerTitle)).toHaveLength(1);
      expect(sections.at(-1)).toMatchObject({ title: ledgerTitle, figureTitle: ledgerTitle });
    }
  });
  it("uses the coordinates as evidence, even when the selected values coincide", () => {
    for (const claim of claims) {
      for (const a of cells) for (const b of cells) {
        const selection = [a, b];
        const exact = selection.map(c => c.join("/")).sort().join(" ")
          === claim.cells.map(c => c.join("/")).sort().join(" ");
        expect(supportsPair(claim, selection)).toBe(exact);
      }
      expect(supportsPair(claim, [claim.cells[0]])).toBe(false);
      expect(supportsPair(claim, [...claim.cells, claim.cells[0]])).toBe(false);
    }
  });
  it("distinguishes a difference, a ratio and a missing measurement", () => {
    expect(claims.map(c => c.cells.map(cellValue))).toEqual([[24, 18], [24, 18], [null, 12]]);
    expect(claims.map(c => readClaim(c).verdict)).toEqual(["supports", "contradicts", "unknown"]);
    expect(readClaim(claims[0]).why).toContain("24 − 18 = 6");
    expect(readClaim(claims[1]).why).toContain("iki katı 36");
    expect(readClaim(claims[2]).why).toContain("Eksik hücre sıfır sayılamaz");
  });
  it("prints the same register and explanations without interactive controls on the sheet", () => {
    const live = renderToStaticMarkup(createElement(LedgerEvidenceFigure));
    const sheet = renderToStaticMarkup(createElement(LedgerEvidenceFigure, { reference: true }));
    for (const html of [live, sheet]) {
      expect(html).toContain("<caption>Hafta sonu ödünç verilen kitaplar (adet)</caption>");
      expect(html).toContain('scope="row">Ada');
      expect(html).toContain("Kayıt yok");
    }
    for (const claim of claims) {
      expect(sheet).toContain(readClaim(claim).why);
      expect(live).not.toContain(readClaim(claim).why);
    }
    expect(sheet).not.toContain("<button");
  });
});
