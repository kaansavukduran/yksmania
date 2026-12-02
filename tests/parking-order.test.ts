import { expect, it } from "vitest";
import { topicPatternSummary } from "../src/domain/osymPatterns";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { osymRows } from "../src/learning/osym";
import { earlyCarPatterns, parkingOrderExampleTitle, parkingOrderTitle } from "../src/learning/parkingOrder";

it("enumerates every valid placement before putting distinct cars in the cells", () => {
  const valid: number[][] = [];
  for (let a = 0; a <= 2; a++) {
    for (let b = 0; b <= 2; b++) {
      const c = 2 - a - b;
      if (c >= 0) valid.push([a, b, c]);
    }
  }
  expect(earlyCarPatterns.map((pattern) => pattern.join()).sort()).toEqual(valid.map((pattern) => pattern.join()).sort());
  expect(valid.length * 2 * 24).toBe(288);
});

it.each([
  ["binom-kaynak-035", 14, "E", "E", 29],
  ["permutasyon-kaynak-032", 15, "A", "B", 30],
  ["olasilik-kaynak-036", 16, "B", "E", 30],
])("anchors the two official AYT records for %s to their shared lesson", (slug, q, key25, key26, page25) => {
  const id = `topic-tyt-mat-${slug}`;
  const matches = topicPatternSummary(osymRows, id, "AYT")?.matches.filter((row) => row.q === q && row.y >= 2025);
  expect(matches?.map((row) => [row.y, row.a, row.physicalPage, row.topic])).toEqual([
    [2026, key26, 31, null],
    [2025, key25, page25, null],
  ]);
});

it("uses the same diagram in the separate worked cheat sheet", () => {
  const sheet = studyCheatSheet("topic-tyt-mat-permutasyon-kaynak-032");
  expect(sheet?.examples.find(({ title }) => title === parkingOrderExampleTitle)?.stepFigures)
    .toContain(parkingOrderTitle);
});
