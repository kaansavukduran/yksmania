import { expect, it } from "vitest";
import { pressForm, suffixPressTitle, words } from "../src/learning/suffixPress";
import { studyGuide } from "../src/learning/guides";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";

it("preserves the vowel comparison in the lesson and sheet, then appends the same consonant workshop", () => {
  const guide = studyGuide("ses-bilgisi")!;
  const intro = guide.sections.find(section => section.figureTitle === suffixPressTitle)!.paragraphs.join(" ");
  expect(intro).toContain("Kalemi");
  expect(intro.toLocaleLowerCase("tr")).not.toMatch(/kitabı|kitapta/);
  const sheet = studyCheatSheet("detail-250")!;
  expect(sheet.lessonId).toBe("ses-bilgisi");
  expect(guide.sections).toHaveLength(12);
  expect(guide.examples).toHaveLength(12);
  for (const sections of [guide.sections, sheet.sections]) {
    expect(sections.find(s => s.title === "Ünlü düşmesi ile daralma: eksildi mi, değişti mi?")?.figureTitle)
      .toBe("Ünlü düşmesi ile daralma: eksildi mi, değişti mi?");
    expect(sections.filter(s => s.title === suffixPressTitle)).toHaveLength(1);
    expect(sections.at(-1)).toMatchObject({ title: suffixPressTitle, figureTitle: suffixPressTitle });
  }
  expect(sheet.sections.find(s => s.title.startsWith("Ünlü düşmesi ile daralma"))?.table?.rows)
    .toContainEqual(["burun + u", "burnu", "Kökteki ikinci u düşer"]);
});

const expected = [
  ["kitap", "kitabı", 4, "kitapta", 5],
  ["kanat", "kanadı", 4, "kanatta", 5],
  ["anıt", "anıtı", -1, "anıtta", 4],
  ["süt", "sütü", -1, "sütte", 3],
  ["yol", "yolu", -1, "yolda", -1],
] as const;

for (const [index, [stem, object, direct, place, local]] of expected.entries()) {
  for (const [mode, word, altered] of [["object", object, direct], ["place", place, local]] as const) {
    it("locates the affected tile in " + word, () => {
      const entry = words[index];
      expect(entry.stem).toBe(stem);
      const result = pressForm(entry, mode);
      expect(result).toMatchObject({ word, altered, change: altered < 0 ? "none" : altered < stem.length ? "stem" : "suffix" });
      const source = stem + result.input;
      expect([...word].flatMap((letter,i) => letter === source[i] ? [] : [i])).toEqual(altered < 0 ? [] : [altered]);
      expect(result.example.toLocaleLowerCase("tr-TR").split(/\P{L}+/u)).toContain(word);
    });
  }
}

it("holds the suffix fixed across two disyllables ending in t without inventing a universal rule", () => {
  const wing = pressForm(words[1], "object");
  const monument = pressForm(words[2], "object");
  expect(wing.input).toBe("ı");
  expect(monument.input).toBe(wing.input);
  expect(wing.change).toBe("stem");
  expect(monument.change).toBe("none");
});
