import { expect, it } from "vitest";
import { rowsWithoutTopic } from "../src/domain/osymPatterns";
import { osymRows } from "../src/learning/osym";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { logRulerAlignment, logarithmicRulersExampleTitle, logarithmicRulersTitle, rulerPairs } from "../src/learning/logarithmicRulers";

it("matches all 40 Mathematics questions to the physical page and answer column", () => {
  const keyByPage = [
    [25, "EBC"], [26, "CADA"], [27, "CCE"], [28, "BDAA"],
    [29, "BABE"], [30, "ADCD"], [31, "CBB"], [32, "CDBE"],
    [33, "ACB"], [34, "EDB"], [35, "AAB"], [36, "AE"],
  ] as const;
  const expected = keyByPage.flatMap(([page, key]) => [...key].map((answer) => [page, answer]));
  const math = osymRows.filter(({ y, e, test }) => y === 2018 && e === "AYT" && test === "Matematik");
  expect(math.map(({ q, physicalPage, a }) => [q, physicalPage, a]))
    .toEqual(expected.map(([page, answer], index) => [index + 1, page, answer]));
});

it("preserves the topic gaps and historical scope notes near the official reference", () => {
  const pending = rowsWithoutTopic(osymRows, "ayt-geometri");
  expect(pending).toHaveLength(24);
  expect(pending.filter(({ y }) => y === 2021 || y === 2022)).toEqual([]);
  expect(pending.filter(({ y }) => y === 2018).map(({ q, physicalPage }) => [q, physicalPage]))
    .toEqual([[36, 35], [37, 35], [38, 35], [40, 36]]);
  expect(pending.filter(({ y }) => y === 2018).every(({ scopeNote }) => scopeNote?.includes("2026"))).toBe(true);
  expect(pending.every(({ topic, topic2, sharedTytTopics }) => !topic && !topic2 && !sharedTytTopics?.length)).toBe(true);
});

it("aligns corresponding ticks at the same rendered positions for every allowed ratio", () => {
  expect(logRulerAlignment(1.5).matches).toEqual([18, 24]);
  for (const ratio of [1, 1.25, 1.5, 1.75, 2]) {
    const { shift, matches } = logRulerAlignment(ratio);
    expect(matches).toHaveLength(2);
    matches.forEach((bottom, index) => {
      expect(Math.log10(bottom) + shift).toBeCloseTo(Math.log10(rulerPairs[index]), 12);
      expect(rulerPairs[index] / bottom).toBeCloseTo(ratio, 12);
    });
  }
  const example = studyCheatSheet("detail-472")?.examples.find(({ title }) => title === logarithmicRulersExampleTitle);
  expect(example?.stepFigures?.[0]).toBe(logarithmicRulersTitle);
});
