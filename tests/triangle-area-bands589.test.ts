import { expect, it } from "vitest";
import { osymRows } from "../src/learning/osym";
import { triangleAreaBands } from "../src/learning/triangleAreaBands";

it("matches cumulative triangle area to the visible cuts", () => {
  for (const count of [2, 3, 4, 5]) {
    for (const equalArea of [false, true]) {
      const bands = triangleAreaBands(count, equalArea);
      const shares = bands.map(({ top, bottom, fraction }, index) => {
        expect(top).toBeCloseTo(index ? bands[index - 1].bottom : 0, 12);
        const [numerator, denominator] = fraction.split("/").map(Number);
        expect(bottom ** 2 - top ** 2).toBeCloseTo(numerator / denominator, 12);
        return numerator / denominator;
      });
      expect(shares.reduce((sum, share) => sum + share, 0)).toBeCloseTo(1, 12);
      expect(bands.at(-1)?.bottom).toBe(1);
    }
  }
});

it("keeps the verified 2023 AYT geometry pages and math key at the lesson targets", () => {
  const paper = osymRows.filter(({ y, e, subject, test }) => y === 2023 && e === "AYT" && subject === "ayt-geometri" && test === "Matematik");
  expect(paper).toHaveLength(10);
  expect(paper.map(({ q, physicalPage, a }) => [q, physicalPage, a])).toEqual([
    [31, 33, "C"], [32, 33, "A"], [33, 33, "E"], [34, 34, "C"], [35, 34, "B"],
    [36, 34, "E"], [37, 35, "A"], [38, 35, "E"], [39, 35, "B"], [40, 36, "C"],
  ]);
  expect(paper.every(({ topic, sharedTytTopics }) => topic || sharedTytTopics?.length)).toBe(true);
  expect(paper.find(({ q }) => q === 32)?.sharedTytTopics).toEqual(["topic-tyt-geo-eslik-benzerlik-031"]);
});
