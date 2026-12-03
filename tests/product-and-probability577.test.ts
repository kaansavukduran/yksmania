import { expect, it } from "vitest";
import { conditionalPairs, matchingRows, matchingCount } from "../src/learning/conditionalGrid";
import { productGrid, productIntersection, productRowChoices, productUnion } from "../src/learning/productGrid";
import { osymRows } from "../src/learning/osym";
import { topicPatternSummary } from "../src/domain/osymPatterns";

it("changes the columns without changing the chosen row values", () => {
  expect(productUnion).toEqual([1,3,5,7,9,11]);
  expect(productIntersection).toEqual([3,5,7]);
  for (const rows of productRowChoices) {
    const all = productGrid(rows,false);
    const common = productGrid(rows,true);
    expect(new Set(all.map(point => `${point.x},${point.y}`)).size).toBe(6 * rows.length);
    expect(common).toEqual(all.filter(point => [3,5,7].includes(point.x)));
    expect(common).toHaveLength(3 * rows.length);
  }
});

it("counts each eligible pair and the separate concrete container choices", () => {
  const eligible = conditionalPairs.filter(pair => pair.eligible);
  expect(conditionalPairs).toHaveLength(28);
  expect(eligible).toHaveLength(13);
  expect(eligible.filter(pair => pair.desired).map(({ first,second }) => [first,second])).toEqual([[3,6]]);
  expect(matchingRows.map(row => row.fitting)).toEqual([
    [true,true,false,false,false,false,false],
    [true,true,true,false,false,false,false],
    [true,true,true,true,true,false,false],
    [true,true,true,true,true,true,true],
  ]);
  expect(matchingCount).toBe(17);
});

const probability = "topic-tyt-mat-olasilik-kaynak-036";
const combinations = "topic-tyt-mat-kombinasyon-kaynak-034";
const binomial = "topic-tyt-mat-binom-kaynak-035";
const placements = [
  [2021,8,27,"E","detail-224"], [2021,11,28,"A","detail-223"],
  [2021,14,29,"D",probability], [2021,15,29,"D",combinations], [2021,16,29,"C",binomial],
  [2022,8,27,"D","detail-224"], [2022,12,28,"C","detail-223"],
  [2022,13,29,"C",binomial], [2022,14,29,"A",combinations], [2022,15,29,"C",probability],
] as const;

it.each(placements)("preserves the source and exam boundary for %s AYT question %s", (y,q,physicalPage,a,topic) => {
  const row = osymRows.find(row => row.y === y && row.e === "AYT" && row.test === "Matematik" && row.q === q);
  expect(row).toMatchObject({ a, physicalPage, subject:"ayt-matematik", topic:null, sharedTytTopics:[topic] });
  expect(topicPatternSummary(osymRows,topic,"AYT")?.matches).toContain(row);
  expect(topicPatternSummary(osymRows,topic,"TYT")?.matches ?? []).not.toContain(row);
});
