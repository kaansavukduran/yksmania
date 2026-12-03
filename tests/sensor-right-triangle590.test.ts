import { expect, it } from "vitest";
import { officialBooklets } from "../src/domain/pastExams";
import { osymRows } from "../src/learning/osym";
import { sensorDistances } from "../src/learning/sensorRightTriangle";

it("recovers remaining distance from two measured diagonals", () => {
  for (let travel = 10; travel <= 70; travel++) {
    const { first, second, remaining } = sensorDistances(travel);
    const result = (first ** 2 - second ** 2 - travel ** 2) / (2 * travel);
    expect(result).toBeCloseTo(remaining, 11);
  }
  expect(sensorDistances(69)).toEqual({ first: 100, second: 61, remaining: 11 });
});

it.each([
  [2019, 49, [33, 34, 34, 34, 34, 35, 35, 35, 35, 36], "CEDBACBECC"],
  [2020, 48, [32, 33, 33, 34, 34, 34, 35, 35, 35, 35], "DCBBCECAAC"],
] as const)("matches %i AYT Mathematics to its verified pages and answer column", (year, keyPage, pages, key) => {
  const booklet = officialBooklets.find(({ id }) => id === `${year}-ayt`);
  expect(booklet?.pages).toBe(keyPage);
  expect(booklet?.url).toMatch(/^https:\/\/dokuman\.osym\.gov\.tr\//);
  const questions = osymRows.filter(({ y, e, test, q }) => y === year && e === "AYT" && test === "Matematik" && q >= 31);
  expect(questions.map(({ q, physicalPage, a }) => [q, physicalPage, a])).toEqual(pages.map((page, index) => [index + 31, page, key[index]]));
  expect(questions.every(({ topic, sharedTytTopics }) => topic || sharedTytTopics?.length)).toBe(true);
});
