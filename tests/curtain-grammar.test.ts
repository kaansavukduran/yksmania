import { expect, it } from "vitest";
import { checkReading, copula, groupChoices, openingFrames, verbal } from "../src/learning/curtainGrammar";

it("compares a past state, ongoing opening and bounded event without attributing the modeled percentages to the verb", () => {
  expect(copula.scenes.map(row => [row.predicate, row.kind, row.analysis])).toEqual([
    ["açıktı", 0, "açık + idi → açıktı"],
    ["açılıyordu", 1, "açılıyor + idi → açılıyordu"],
    ["açıldı", 2, "açıl- + -dı → açıldı"],
  ]);
  expect(openingFrames[0]).toEqual([100, 100, 100, 100]);
  expect(openingFrames[1][3]).toBeLessThan(100);
  expect(openingFrames[2][0]).toBe(0);
  expect(openingFrames[2][3]).toBe(100);
  for (const frames of openingFrames.slice(1)) {
    for (let i = 1; i < frames.length; i++) expect(frames[i]).toBeGreaterThan(frames[i - 1]);
  }
});

it("distinguishes the nominal subject, noun modifier and time relation, then identifies two jobs in a fresh sentence", () => {
  expect(verbal.scenes.map(row => [row.predicate, row.kind, row.verbalGroup])).toEqual([
    ["zordu", 0, "Perdeyi açmak"],
    ["gülümsedi", 1, "Perdeyi açan"],
    ["gülümsedi", 2, "perdeyi açınca"],
  ]);
  expect(copula.transfer.words).toEqual(["Koşan", "çocuk", "bahçedeydi"]);
  expect(copula.transfer).toMatchObject({ predicate: "bahçedeydi", kind: 0 });
  expect(verbal.transfer).toMatchObject({ words: copula.transfer.words, predicate: "bahçedeydi", verbalGroup: "Koşan", kind: 1 });
});

for (const w of [copula, verbal]) {
  it.each([...w.scenes, w.transfer])(w.title + " · $tab accepts one combination only", row => {
    const groups = groupChoices(row);
    if (w === verbal) expect(groups.join(" ")).toBe(row.words.join(" "));
    let accepted = 0;
    for (const predicate of row.words) for (const group of [undefined, ...groups]) {
      w.choices.forEach((_, kind) => {
        const result = checkReading(row, predicate, kind, group);
        if (result.correct) {
          accepted++;
          expect([predicate, group, kind]).toEqual([row.predicate, row.verbalGroup, row.kind]);
          expect(result.feedback).toBe(row.why);
        } else expect(result.feedback).not.toContain(row.why);
      });
    }
    expect(accepted).toBe(1);
  });
}
