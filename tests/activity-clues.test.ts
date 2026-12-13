import { expect, it } from "vitest";
import { activityPair, filterClues, marks, vitaminCards } from "../src/learning/activityClues";

it("separates high activity from a rising line and a fall from zero", () => {
  const pairs = [0,1,2,3,4].map(activityPair);
  expect(pairs.map(pair => pair.trend)).toEqual(["artıyor","artıyor","değişmiyor","azalıyor","azalıyor"]);
  expect(pairs[2].label).toBe("C–D");
  expect(pairs[2].reading).toContain("C noktasında yüksek, D noktasında yüksek");
  expect(marks.filter(p => p.level === Math.max(...marks.map(m => m.level))).map(p => p.letter)).toEqual(["C", "D"]);
  expect(marks.every(point => point.level > 0)).toBe(true);
  expect(() => activityPair(5)).toThrow(RangeError);
});

it("narrows six columns by both clues and allows an empty intersection", () => {
  expect(filterClues("Yağda", "").selected).toEqual(["A","D","E","K"]);
  expect(filterClues("Suda", "").selected).toEqual(["B","C"]);
  for (const card of vitaminCards) {
    expect(filterClues(card.group, card.clue).selected).toEqual([card.name]);
    expect(filterClues(card.group === "Yağda" ? "Suda" : "Yağda", card.clue).selected).toEqual([]);
  }
  expect(filterClues("Suda", "Kolajen yapımı").selected).toEqual(["C"]);
  expect(filterClues("Yağda", "Kanın pıhtılaşması").selected).toEqual(["K"]);
});
