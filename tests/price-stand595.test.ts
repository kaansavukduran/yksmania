import { expect, it } from "vitest";
import { frontChoices, standArrangements } from "../src/learning/priceStand";
import { osymRows } from "../src/learning/osym";

it("counts exactly twenty-four distinct price arrangements with an ordered column in each case", () => {
  const seen = new Set<string>();
  expect(frontChoices).toEqual([6, 10, 14, 18]);
  for (const middle of frontChoices) {
    const arrangements = standArrangements(middle);
    expect(arrangements).toHaveLength(6);
    for (const { front, back } of arrangements) {
      expect(front[1]).toBe(middle);
      expect(back[1]).toBe(22);
      expect([...front, ...back].sort((a, b) => a - b)).toEqual([6, 10, 14, 18, 22, 26]);
      expect(front.every((price, index) => price < back[index])).toBe(true);
      seen.add(JSON.stringify([front, back]));
    }
  }
  expect(seen.size).toBe(24);
  expect(standArrangements(26)).toEqual([]);
});

it("keeps each new 2023 record on the verified page, answer and lesson", () => {
  const expected = [
    [5, 26, "D", ["detail-204"]],
    [6, 26, "E", ["detail-205"]],
    [7, 26, "D", ["detail-200", "detail-199"]],
    [8, 26, "C", ["detail-197"]],
    [9, 27, "A", ["detail-223"]],
    [10, 27, "E", ["detail-224"]],
    [12, 27, "A", ["topic-tyt-mat-binom-kaynak-035"]],
    [13, 28, "B", ["topic-tyt-mat-permutasyon-kaynak-032"]],
    [14, 28, "B", ["topic-tyt-mat-olasilik-kaynak-036"]],
  ] as const;
  const math = osymRows.filter(({ y, e, test }) => y === 2023 && e === "AYT" && test === "Matematik");
  for (const [question, page, answer, topics] of expected) {
    expect(math.find(({ q }) => q === question)).toMatchObject({ physicalPage: page, a: answer, sharedTytTopics: topics });
  }
});
