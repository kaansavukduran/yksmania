import { expect, it } from "vitest";
import { osymRows } from "../src/learning/osym";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { branchingOrderExampleTitle, branchingOrderTitle, orderEdges, orderRanks, staircaseCounts, staircasePathsExampleTitle, staircasePathsTitle } from "../src/learning/branchingPaths";

it("matches Pascal arrivals to enumerated move sequences", () => {
  for (const moves of [1, 2, 3, 4, 5]) {
    const arrivals = Array<bigint>(moves + 1).fill(0n);
    for (let route = 0; route < 2 ** moves; route += 1) {
      const rights = route.toString(2).replaceAll("0", "").length;
      arrivals[rights] += 1n;
    }
    const { rows, total } = staircaseCounts(moves);
    expect(rows[moves]).toEqual(arrivals);
    expect(total).toBe(BigInt(2 ** moves));
  }
});

it("uses both allowed assignments with invariant sums", () => {
  const first = orderRanks(false);
  const second = orderRanks(true);
  for (const ranks of [first, second]) {
    expect([...ranks.values()].sort()).toEqual([1, 2, 3, 4, 5, 6, 7]);
    for (const [from, to] of orderEdges) expect(ranks.get(from)!).toBeLessThan(ranks.get(to)!);
    expect(ranks.get("Q")! + ranks.get("S")! + ranks.get("T")!).toBe(11);
  }
  expect(first.get("S")).toBe(second.get("T"));
  expect(first.get("T")).toBe(second.get("S"));
  expect(first.get("S")).not.toBe(second.get("S"));
});

it("keeps the official page anchors and both worked diagrams", () => {
  const records = osymRows.filter(({ y, e, test, q }) => y === 2018 && e === "TYT" && test === "Temel Matematik" && (q === 27 || q === 28));
  expect(records.map(({ q, physicalPage, a, topic }) => [q, physicalPage, a, topic])).toEqual([
    [27, 29, "E", "detail-204"], [28, 30, "C", "topic-tyt-mat-binom-kaynak-035"],
  ]);
  expect(studyCheatSheet("detail-204")?.examples.find(({ title }) => title === branchingOrderExampleTitle)?.stepFigures?.[1]).toBe(branchingOrderTitle);
  expect(studyCheatSheet("topic-tyt-mat-binom-kaynak-035")?.examples.find(({ title }) => title === staircasePathsExampleTitle)?.stepFigures?.[1]).toBe(staircasePathsTitle);
});
