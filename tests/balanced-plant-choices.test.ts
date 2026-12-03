import { expect, it } from "vitest";
import { topicPatternSummary } from "../src/domain/osymPatterns";
import { balancedPlantChoicesExampleTitle, balancedPlantChoicesTitle, balancedPlantCounts } from "../src/learning/balancedPlantChoices";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { osymRows } from "../src/learning/osym";

it("removes every selection containing the forbidden pair in each size", () => {
  expect(balancedPlantCounts(3, 3, 1)).toEqual({ all: 9, excluded: 1, allowed: 8 });
  expect(balancedPlantCounts(3, 3, 2)).toEqual({ all: 9, excluded: 4, allowed: 5 });
  expect(balancedPlantCounts(3, 3, 3)).toEqual({ all: 1, excluded: 1, allowed: 0 });
  expect([1, 2, 3].reduce((total, size) => total + balancedPlantCounts(4, 3, size).allowed, 0)).toBe(24);
  expect(studyCheatSheet("topic-tyt-mat-kombinasyon-kaynak-034")?.examples
    .find(({ title }) => title === balancedPlantChoicesExampleTitle)?.stepFigures).toContain(balancedPlantChoicesTitle);
});

it("places the combination and probability questions and keeps the functions in their historical TYT archive", () => {
  const counts = topicPatternSummary(osymRows, "topic-tyt-mat-kombinasyon-kaynak-034", "TYT")?.matches;
  expect(counts?.find(({ y, q }) => y === 2026 && q === 29)).toMatchObject({ a: "B", physicalPage: 33 });
  const probabilities = topicPatternSummary(osymRows, "topic-tyt-mat-olasilik-kaynak-036", "TYT")?.matches;
  expect(probabilities?.filter(({ y, q }) => y >= 2025 && q === 30).map(({ y, a, physicalPage }) => [y, a, physicalPage]))
    .toEqual([[2026, "A", 33], [2025, "B", 32]]);
  const historical = topicPatternSummary(osymRows, "detail-463", "TYT")?.matches;
  expect(historical?.map(({ y, q, a, physicalPage, topic }) => [y, q, a, physicalPage, topic]))
    .toEqual([
      [2026, 12, "B", 28, null], [2025, 13, "C", 27, null], [2023, 12, "B", 26, null], [2022, 12, "B", 28, null],
      [2020, 13, "B", 27, null], [2020, 14, "A", 27, null],
      [2019, 14, "A", 27, null], [2019, 15, "A", 27, null], [2018, 15, "B", 25, null],
    ]);
});
