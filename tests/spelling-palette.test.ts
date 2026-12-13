import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { paletteScenes, readSpelling, spellingPaletteTitle } from "../src/learning/spellingPalette";
import SpellingPaletteFigure from "../src/learning/SpellingPaletteFigure";
import { sectionInteractiveDiagrams } from "../src/learning/sectionFigures/registry";
import { studyGuide } from "../src/learning/guides";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";

describe("Daldan kumaşa", () => {
  const cases = [
    ["branch", "nar çiçeği", "Daldaki nar çiçeği sabah açtı.", true],
    ["lining", "narçiçeği", "Terzi astar için narçiçeği bir kumaş seçti.", false],
    ["collar", "gece mavisi", "Terzi ceket yakası için gece mavisi bir kumaş aldı.", true],
  ] as const;
  for (const [id, expression, sentence, gap] of cases) {
    it(sentence, () => {
      const scene = paletteScenes.find(item => item.id === id)!;
      for (const checked of [false, true]) {
        expect(readSpelling(scene, null, checked)).toMatchObject({ gap: null, expression: "…", verdict: null });
      }
      const measure = gap ? "2 sözcük · 1 boşluk" : "1 sözcük · 0 boşluk";
      expect(readSpelling(scene, gap, false)).toEqual({ expression, sentence, gap, measure, verdict: null });
      const draft = readSpelling(scene, !gap, false);
      expect(draft.expression).not.toBe(expression);
      expect(draft.gap).toBe(!gap);
      expect(draft.verdict).toBeNull();
      expect(readSpelling(scene, gap, true)).toEqual({ expression, sentence, gap, measure, verdict: "Doğru" });
      expect(readSpelling(scene, !gap, true)).toEqual({ expression, sentence, gap, measure, verdict: "Düzeltme" });
    });
  }
  it("keeps the initial sentence blank and the reasons hidden until checked", () => {
    const html = renderToStaticMarkup(createElement(SpellingPaletteFigure, {}));
    expect(html).toContain("Daldaki … sabah açtı.");
    expect(html).toContain('data-gap="unknown"');
    expect(html).toContain("disabled");
    for (const scene of paletteScenes) {
      expect(html).not.toContain(scene.why);
      expect(html).not.toContain(scene.mistake);
    }
    expect(html).not.toContain("boşluk");
  });
  it("uses the same worked sentences on the sheet with no live controls", () => {
    const section = { title: spellingPaletteTitle, figureTitle: spellingPaletteTitle };
    expect(studyGuide("yazim-kurallari")?.sections.at(-1)).toMatchObject(section);
    expect(studyCheatSheet("detail-263")?.sections.at(-1)).toMatchObject(section);
    expect(sectionInteractiveDiagrams["yazim-kurallari"][spellingPaletteTitle]).toBe(SpellingPaletteFigure);
    const html = renderToStaticMarkup(createElement(SpellingPaletteFigure, { reference: true }));
    expect(html.match(/<svg/g)).toHaveLength(3);
    expect(html.match(/data-gap="true"/g)).toHaveLength(2);
    expect(html.match(/data-gap="false"/g)).toHaveLength(1);
    for (const [id, , sentence] of cases) {
      const scene = paletteScenes.find(item => item.id === id)!;
      expect(html).toContain(scene.picture + " " + sentence);
      expect(html).toContain(scene.why);
    }
    expect(html).not.toMatch(/<button|<input|<select|NaN|Infinity|undefined/);
  });
});
