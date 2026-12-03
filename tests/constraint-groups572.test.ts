import { expect, it } from "vitest";
import { groupTarget, groupTokens, packagePlans, rowClues, rowLength, rowPositions } from "../src/learning/constraintGroups";

it("lists all possible three-box plans and checks inventory for both teams", () => {
  expect(packagePlans.map(plan => [plan.parts, plan.canRepeat])).toEqual([
    [[4, 2, 1], false], [[3, 3, 1], false], [[3, 2, 2], true],
  ]);
  expect(packagePlans.map(({ amounts }) => amounts.filter(({ count, stock }) => count * 2 > stock).map(({ parts }) => parts)))
    .toEqual([[4], [3], []]);
});

it("finds one unordered equal-total partition that includes each group size", () => {
  const matching: number[][] = [];
  for (let mask = 1; mask < (1 << groupTokens.length) - 1; mask++) {
    if (!(mask & 1)) continue;
    const first = groupTokens.filter((_, index) => mask & (1 << index));
    const second = groupTokens.filter((_, index) => !(mask & (1 << index)));
    if (!first.includes(first.length) || !second.includes(second.length)) continue;
    if (first.reduce((sum, value) => sum + value, 0) === groupTarget) matching.push(first, second);
  }
  expect(matching).toEqual([[1, 3, 4, 5], [2, 11]]);
});

it("checks every two-color row and both possible directions for each walker", () => {
  const solutions: { positions: number[]; colors: boolean[] }[] = [];
  for (let mask = 0; mask < (1 << rowLength); mask++) {
    const colors = Array.from({ length: rowLength }, (_, index) => Boolean(mask & (1 << index)));
    const possible = rowClues.map(clue => colors.flatMap((_, index) => {
      const paths = [colors.slice(0, index), colors.slice(index + 1)];
      return paths.some(path => path.filter(Boolean).length === clue.green && path.filter(color => !color).length === clue.blue)
        ? [index + 1] : [];
    }));
    for (const a of possible[0]) for (const b of possible[1]) for (const c of possible[2]) {
      if (new Set([a, b, c]).size === 3) solutions.push({ positions: [a, b, c], colors: [a, b, c].map(position => colors[position - 1]) });
    }
  }
  expect(solutions.length).toBeGreaterThan(0);
  expect(new Set(solutions.map(({ positions }) => positions.join(",")))).toEqual(new Set(["3,2,7", "5,6,1"]));
  expect(solutions.every(({ colors }) => colors.join(",") === "false,false,true")).toBe(true);
  expect(rowPositions(true).map(({ position, direction }) => [position, direction])).toEqual([[3, 1], [2, 1], [7, -1]]);
  expect(rowPositions(false).map(({ position, direction }) => [position, direction])).toEqual([[5, -1], [6, -1], [1, 1]]);
});
