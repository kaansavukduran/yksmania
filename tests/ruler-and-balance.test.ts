import { expect, it } from "vitest";
import { osymRows } from "../src/learning/osym";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { balanceAfterTransfer, rulerAlignment, rulerMarginsExampleTitle, rulerMarginsTitle, transferBalanceExampleTitle, transferBalanceTitle } from "../src/learning/rulerAndBalance";

it("reads from the second ruler's zero rather than its physical edge", () => {
  for (const [margin, end, reading] of [[0.6, 9.2, 3.45], [1, 10, 4.25], [1.3, 10.6, 4.85]]) {
    const point = rulerAlignment(margin);
    expect(point.upperLength).toBeCloseTo(end, 10);
    expect(point.secondZero).toBe(5.75);
    expect(point.aligned).toBeCloseTo(reading, 10);
    expect(point.secondZero + point.aligned).toBeCloseTo(end, 10);
  }
});

it("conserves total mass when one load changes sides", () => {
  for (const moved of [12, 18]) {
    for (const added of [12, 24, 36, 42]) {
      const state = balanceAfterTransfer(added, moved);
      expect(state.left + state.right).toBe(60 + added);
      expect(state.difference).toBe(state.left - state.right);
      expect(state.left === state.right).toBe(added === 2 * moved);
    }
    expect(balanceAfterTransfer(0, moved).required).toBe(2 * moved);
  }
});

it("opens both original worked diagrams next to the verified official source records", () => {
  const rows = osymRows.filter(({ y, e, subject, q }) => y === 2018 && e === "TYT" && subject === "tyt-matematik" && (q === 7 || q === 10));
  expect(rows.map(({ q, a, physicalPage, topic }) => [q, a, physicalPage, topic])).toEqual([
    [7, "D", 23, "detail-194"],
    [10, "E", 24, "detail-203"],
  ]);
  expect(studyCheatSheet("detail-194")?.examples.find(({ title }) => title === rulerMarginsExampleTitle)?.stepFigures?.[0]).toBe(rulerMarginsTitle);
  expect(studyCheatSheet("detail-203")?.examples.find(({ title }) => title === transferBalanceExampleTitle)?.stepFigures?.[0]).toBe(transferBalanceTitle);
});
