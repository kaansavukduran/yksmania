import { expect, it } from "vitest";
import { osymRows } from "../src/learning/osym";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { continuousRevenueBest, discreteRevenueExampleTitle, discreteRevenueTitle, maxPriceSteps, subscriptionRevenue } from "../src/learning/discreteRevenue";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

it("enumerates every permitted price and draws the corresponding exact revenue", () => {
  const graph = sectionFigures["turev-teget"][discreteRevenueTitle];
  const ranked = Array.from({ length: maxPriceSteps + 1 }, (_, steps) => {
    const model = subscriptionRevenue(steps);
    const expected = 18_000 + 1_200 * steps - 160 * steps ** 2;
    expect(model.revenue).toBe(expected);
    expect(model.customers).toBeGreaterThanOrEqual(0);
    const marker = graph.draw(steps, 0).els.find((element) => element.k === "pt");
    expect(marker?.p).toEqual([steps / 2, expected / 4000]);
    return { steps, ...model };
  }).sort((a, b) => b.revenue - a.revenue);
  expect(ranked[0]).toEqual({ steps: 4, price: 46, customers: 440, revenue: 20_240 });
  expect(continuousRevenueBest).toBe(3.75);
  expect(subscriptionRevenue(continuousRevenueBest).revenue).toBe(20_250);
});

it("preserves the official question link and makes the example visible in the sheet", () => {
  const source = osymRows.find(({ y, e, test, q }) => y === 2018 && e === "AYT" && test === "Matematik" && q === 22);
  expect(source).toMatchObject({ a: "D", physicalPage: 30, topic: "detail-476" });
  expect(studyCheatSheet("detail-476")?.examples.find(({ title }) => title === discreteRevenueExampleTitle)?.stepFigures?.[0])
    .toBe(discreteRevenueTitle);
});
