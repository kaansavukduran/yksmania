import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import BondWindowFigure from "../src/learning/BondWindowFigure";
import { bondWindowExample, bondWindowSupplement, bondWindows, specimens, windowFeedback, type BuildingBlock } from "../src/learning/bondWindow";

describe("yapı taşı ve bağ pencereleri", () => {
  it("pairs three examples with distinct structural evidence without treating all lipids as polymers", () => {
    expect(specimens.map(key => {
      const w = bondWindows[key];
      return [w.family, w.block, w.bond];
    })).toEqual([
      ["Karbonhidrat", "glucose", "Glikozit bağı"],
      ["Lipit", "glycerolAcids", "Ester bağı"],
      ["Protein", "aminoAcids", "Peptit bağı"],
    ]);
    expect(bondWindows.triglyceride.conclusion).toContain("bir polimer değildir");
    expect(bondWindows.amylose.conclusion).toContain("α(1→4)");
    expect(bondWindows.polypeptide.bonds).toContain("karbon ile azot");
  });

  it("changes the explanation for every one of the nine matches without grading the learner", () => {
    for (const key of specimens) {
      for (const choice of ["glucose", "glycerolAcids", "aminoAcids"] as BuildingBlock[]) {
        const w = bondWindows[key];
        const feedback = windowFeedback(key, choice);
        if (choice === w.block) expect(feedback).toContain(w.conclusion);
        else {
          expect(feedback).toContain(w.units);
          expect(feedback).not.toContain(w.conclusion);
        }
      }
    }
  });

  it("prints three sugar units, three ester links and two internal peptide links across the worked diagrams", () => {
    const lesson = renderToStaticMarkup(createElement(BondWindowFigure));
    const sheet = renderToStaticMarkup(createElement(BondWindowFigure, { reference: true }));
    expect(lesson.match(/data-unit-outline=/g)).toHaveLength(3);
    const images = sheet.match(/<svg .*?<\/svg>/g)!;
    expect(images).toHaveLength(3);
    expect(images[0].match(/data-bridge="glycosidic"/g)).toHaveLength(2);
    expect(images[0].match(/>CH₂OH</g)).toHaveLength(3);
    expect(images[1].match(/data-link="ester"/g)).toHaveLength(3);
    expect(images[1].match(/<polyline/g)).toHaveLength(3);
    expect(images[2].match(/data-link="peptide"/g)).toHaveLength(2);
    for (const side of ["R₁", "R₂", "R₃"]) expect(images[2]).toContain(side);
    expect(sheet).not.toContain("<button");
    expect(bondWindowSupplement.appendSection).toBe(true);
    expect(bondWindowSupplement.examples).toEqual([bondWindowExample]);
  });
});
