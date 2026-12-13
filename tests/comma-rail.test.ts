import { describe, expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { commaChecks, commaRailTitle, commaScenes, readComma } from "../src/learning/commaRail";
import { studyGuide } from "../src/learning/guides";
import { sectionInteractiveDiagrams } from "../src/learning/sectionFigures/registry";

describe("noktalama dizgisi", () => {
  it.each([
    [0, 1, "Genç", "hasta kadına", "Genç, hasta kadına su verdi."],
    [0, 2, "Genç hasta", "kadına", "Genç hasta, kadına su verdi."],
    [1, 1, "Yaşlı", "bekçi köpeğini", "Yaşlı, bekçi köpeğini gezdirdi."],
    [1, 2, "Yaşlı bekçi", "köpeğini", "Yaşlı bekçi, köpeğini gezdirdi."],
  ] as const)("aynı harfleri ve doğru söz öbeklerini korur (%i, %i)", (index, slot, subject, complement, sentence) => {
    const scene = commaScenes[index];
    const result = readComma(scene, slot);
    expect(result).toMatchObject({ subject, complement, sentence, subjectLength: slot, complementLength: 3 - slot });
    expect(result.sentence.replace(",", "")).toBe([...scene.words, scene.predicate].join(" ") + ".");
    expect(scene.explanations[0]).not.toBe(scene.explanations[1]);
  });
  it("düzenek her iki okuyucuya eklenir ve önceki noktalama sayfaları korunur", () => {
    const guide = studyGuide("noktalama-isaretleri")!;
    expect(guide.sections[0].title).toBe("Noktalama, cümledeki bağı görünür kılar");
    expect(guide.sections.at(-1)?.figureTitle).toBe(commaRailTitle);
    expect(studyCheatSheet("detail-264")?.sections.at(-1)?.figureTitle).toBe(commaRailTitle);
    expect(sectionInteractiveDiagrams["noktalama-isaretleri"]?.[commaRailTitle]).toBeTypeOf("function");
    expect(commaChecks.map(item => item.comma)).toEqual([true, false]);
  });
});
