import { expect, it } from "vitest";
import { osymRows } from "../src/learning/osym";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { matchingStackCount, stackExampleTitle, stackHeight, stackTitle, tradeExampleTitle, tradeFromArea, tradeTable, tradeTitle } from "../src/learning/priceAndStack";

it("carries the first sale forward and computes the second transaction's profit", () => {
  expect(tradeFromArea(48)).toEqual({ flatCost: 144000, landCost: 192000, landArea: 12, landRevenue: 240000, landProfit: 48000 });
  for (const area of [20, 24, 52, 76, 80]) {
    const trade = tradeFromArea(area);
    expect(trade.landArea).toBe(area / 4);
    expect(trade.landRevenue).toBe(area * 5000);
    expect(trade.landProfit).toBe(area * 1000);
  }
  expect(studyCheatSheet("detail-214")?.sections.find(({ title }) => title === tradeTitle)?.table).toEqual(tradeTable);
  expect(studyCheatSheet("detail-214")?.examples.find(({ title }) => title === tradeExampleTitle)?.stepFigures?.[0]).toBe(tradeTitle);
});

it("matches heights while counting the first cup once per tower", () => {
  expect(stackHeight(1)).toBe(9);
  expect(stackHeight(4) + stackHeight(6)).toBe(stackHeight(12));
  for (const right of [5, 6, 7, 8, 9]) {
    const matched = matchingStackCount(7, right);
    expect(matched).toBe(9 + right);
    expect(stackHeight(matched)).toBe(stackHeight(7) + stackHeight(right));
  }
  expect(studyCheatSheet("detail-210")?.examples.find(({ title }) => title === stackExampleTitle)?.stepFigures?.[1]).toBe(stackTitle);
});

it("pins the forty 2018 TYT math questions to the checked pages and answer key", () => {
  const official = osymRows.filter(({ y, e, test }) => y === 2018 && e === "TYT" && test === "Temel Matematik");
  const pages = ["DEBC", "BCDA", "BEBD", "CAB", "EADA", "EEA", "DAA", "DE", "CDDC", "CCD", "BAB", "ACB"];
  expect(official.map(({ physicalPage, a }) => [physicalPage, a]))
    .toEqual(pages.flatMap((letters, offset) => [...letters].map((letter) => [22 + offset, letter])));
  expect(official.filter(({ q }) => q === 27 || q === 29).map(({ topic }) => topic))
    .toEqual(["detail-204", "topic-tyt-mat-olasilik-kaynak-036"]);
});
