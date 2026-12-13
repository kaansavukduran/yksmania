import { describe, expect, it } from "vitest";
import { assessBroadcast, broadcast, conjugate, nearestTurn, persons, slot, verbDialSupplement } from "../src/learning/verbDial";

describe("TYT-TUR-14", () => {
  const forms = [
    "yazıyorum yazıyorsun yazıyor yazıyoruz yazıyorsunuz yazıyorlar",
    "yazacağım yazacaksın yazacak yazacağız yazacaksınız yazacaklar",
    "yazmalıyım yazmalısın yazmalı yazmalıyız yazmalısınız yazmalılar",
    "yazdım yazdın yazdı yazdık yazdınız yazdılar",
    "yazmışım yazmışsın yazmış yazmışız yazmışsınız yazmışlar",
    "yazarım yazarsın yazar yazarız yazarsınız yazarlar",
  ];
  forms.forEach((line, mood) => {
    it(`joins the stem and both suffixes for ${line.split(" ")[0]} and the other five people`, () => {
      for (const [person, word] of line.split(" ").entries()) {
        const view = conjugate(mood, person);
        expect(view.word).toBe(word);
        expect(view.analysis.replaceAll("-", "")).toBe(word);
        expect(view.sentence.endsWith(" " + word + ".")).toBe(true);
        expect(view.person).toBe(persons[person]);
        expect(view.ending === "").toBe(person === 2);
        expect(view.spelling.includes("-acağ")).toBe(mood === 1 && [0, 3].includes(person));
        expect(view.link).toBe(mood === 2 && [0, 3].includes(person));
      }
    });
  });

  it("reinterprets the same present form only when its time cue changes", () => {
    const now = conjugate(0, 3);
    const plan = conjugate(0, 3, true);
    expect(now.analysis).toBe("yaz-ıyor-uz");
    expect(plan.analysis).toBe(now.analysis);
    expect(plan.cue).toBe("Yarın");
    expect(plan.meaning).toContain("zaman kayması");
    expect(conjugate(1, 3).analysis).toBe("yaz-acağ-ız");
    expect(conjugate(2, 3, true).analysis).toBe("yaz-malı-y-ız");
    expect(conjugate(2, 3, true)).toEqual(conjugate(2, 3));
  });

  it("keeps the two adjacent sectors one step apart across the boundary", () => {
    expect(nearestTurn(0, 5)).toBe(-1);
    expect(nearestTurn(5, 0)).toBe(6);
    for (let start = -12; start <= 12; start++) {
      for (let index = 0; index < 6; index++) {
        const end = nearestTurn(start, index);
        expect(slot(end)).toBe(index);
        expect(Math.abs(end - start)).toBeLessThanOrEqual(3);
      }
    }
  });

  it("requires all three answers and diagnoses each misconception separately", () => {
    expect(assessBroadcast([])).toBeNull();
    expect(assessBroadcast([1, 0])).toBeNull();
    expect(assessBroadcast([1, 0, 1])).toEqual({ correct: true, note: broadcast.explanation });
    expect(JSON.stringify(verbDialSupplement)).not.toContain(broadcast.explanation);
    for (const [i, choices] of [[0, 0, 1], [1, 1, 1], [1, 0, 0]].entries()) {
      expect(assessBroadcast(choices)).toEqual({ correct: false, note: broadcast.questions[i].hint });
    }
  });
});
