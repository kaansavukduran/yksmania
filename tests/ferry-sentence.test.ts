import { expect, it } from "vitest";
import { checkTransfer, ferrySentence, transferChecks, transferSolution } from "../src/learning/ferrySentence";

it.each([
  ["Hareket", false, "hareket etti", "fiil cümlesi", "olumlu"],
  ["Hareket", true, "hareket etmedi", "fiil cümlesi", "olumsuz"],
  ["Konum", false, "iskeledeydi", "isim cümlesi", "olumlu"],
  ["Konum", true, "iskelede değildi", "isim cümlesi", "olumsuz"],
] as const)("keeps the entire predicate intact at all positions for %s, negative = %s",
  (predicate, negative, phrase, kind, meaning) => {
    for (const position of [0, 1, 2] as const) {
      const t = ferrySentence({ position, predicate, negative });
      expect(t.chunks.map(c => c.text.toLocaleLowerCase("tr-TR"))).toEqual([
        [phrase, "o sabah", "vapur"], ["o sabah", phrase, "vapur"], ["o sabah", "vapur", phrase],
      ][position]);
      expect(t.chunks[position].picture).toBe("predicate");
      expect(t.chunks.filter(c => c.picture !== "predicate").map(c => c.picture)).toEqual(["time", "subject"]);
      expect(t.sentence).toBe(t.chunks.map(c => c.text).join(" ") + ".");
      expect(t.evidence.map(row => row.type)).toEqual([position === 2 ? "kurallı" : "devrik", kind, meaning, "basit"]);
      expect(t.departing).toBe(kind === "fiil cümlesi");
      expect(t.negative).toBe(meaning === "olumsuz");
      if (position === 0 && predicate === "Konum") expect(t.sentence).toMatch(/^İskelede/);
    }
  });

it("accepts only the one complete analysis of the concert sentence and explains each mismatch", () => {
  let variants: string[][] = [[]];
  for (const field of transferChecks) variants = variants.flatMap(v => field.choices.map(c => [...v, c]));
  expect(variants).toHaveLength(48);
  expect(variants.filter(v => checkTransfer(v) === transferSolution)).toEqual([
    ["hazır değildi", "Devrik", "İsim cümlesi", "Olumsuz", "Basit"],
  ]);
  const correct = transferChecks.map(f => f.answer);
  transferChecks.forEach((field, i) => {
    const v = [...correct];
    v[i] = field.choices.find(c => c !== field.answer)!;
    expect(checkTransfer(v)).toContain(field.hint);
  });
});
