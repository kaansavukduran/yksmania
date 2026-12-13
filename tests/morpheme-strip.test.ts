import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { assembleWord, roles } from "../src/learning/morphemeStrip";
import { MorphemeStage } from "../src/learning/MorphemeStage";
import MorphemeStripFigure from "../src/learning/MorphemeStripFigure";

describe("Sözcükte yapı ve son ekin görevi", () => {
  const cases = [
    [false, false, ["davul", "davulu", "davulu"]],
    [false, true, ["davullar", "davulları", "davulları"]],
    [true, false, ["davulcu", "davulcusu", "davulcuyu"]],
    [true, true, ["davulcular", "davulcuları", "davulcuları"]],
  ] as const;
  for (const [player, plural, forms] of cases) {
    for (const [i, role] of roles.entries()) {
      it(forms[i] + " · " + role, () => {
        const word = assembleWord({ player, plural, role });
        expect(word.word).toBe(forms[i]);
        expect(word.base).toBe(player ? "davulcu" : "davul");
        expect(word.structure).toBe(player ? "Türemiş" : "Basit");
        expect(word.count).toBe(Number(plural) + Number(i !== 0));
        expect(word.pieces.map(p => p.label)).toEqual(["Kök", ...(player ? ["Yapım"] : []),
          ...(plural ? ["Çokluk"] : []), ...(i ? [role] : [])]);
        expect(word.meaning).toContain(i === 0 ? "yalın" : i === 1 ? "Kimin?" : player ? "kimi" : "neyi");
        const html = renderToStaticMarkup(createElement(MorphemeStage, { word }));
        expect(html).toContain('aria-label="' + word.description + '"');
        expect(html.match(/data-part=/g)?.length).toBe(word.pieces.length);
        expect(html.match(/<ellipse cy="119"/g)?.length).toBe(plural ? 2 : 1);
        expect(html.includes(">Orkestranın<")).toBe(role === "İyelik");
        expect(html).not.toMatch(/NaN|undefined|Infinity/);
      });
    }
  }
  it("iki ayrı cümlede aynı yazılışı çözer ve kağıtta denetim göstermez", () => {
    const html = renderToStaticMarkup(createElement(MorphemeStripFigure, { reference: true }));
    expect(html.match(/>davulcuları<\/strong>/g)).toHaveLength(2);
    expect(html).toContain("Kimin?");
    expect(html).toContain("Duru kimi");
    expect(html).not.toContain("<button");
  });
});
