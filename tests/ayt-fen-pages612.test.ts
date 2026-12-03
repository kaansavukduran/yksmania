import { expect, it } from "vitest";
import { officialBooklets } from "../src/domain/pastExams";
import { osymRows } from "../src/learning/osym";

const pageEnds = [
  [2018, 37, 50, [2, 5, 7, 10, 14, 19, 22, 26, 31, 34, 39, 40]],
  [2019, 37, 49, [4, 6, 10, 14, 17, 21, 26, 30, 33, 36, 40]],
  [2020, 36, 48, [2, 6, 9, 13, 18, 22, 25, 30, 32, 37, 40]],
  [2021, 37, 49, [3, 5, 7, 11, 16, 20, 24, 28, 32, 36, 40]],
  [2022, 38, 50, [3, 5, 8, 11, 15, 20, 24, 30, 32, 37, 40]],
  [2023, 37, 50, [2, 5, 8, 12, 15, 19, 23, 27, 31, 34, 38, 40]],
  [2024, 37, 49, [3, 7, 9, 12, 15, 20, 24, 28, 33, 37, 40]],
  [2025, 37, 50, [3, 5, 7, 9, 13, 16, 20, 25, 29, 33, 35, 40]],
  [2026, 39, 50, [3, 5, 9, 14, 19, 23, 27, 32, 37, 40]],
] as const;

it.each(pageEnds)("links every %i Science row to its physical question page", (year, first, key, ends) => {
  const book = officialBooklets.find(b => b.exam === "AYT" && b.year === year);
  expect(book?.pages).toBe(key);
  expect(new URL(book!.url).hostname).toBe("dokuman.osym.gov.tr");
  const subjectRows = osymRows.filter(row => row.y === year && row.e === "AYT" && row.test === "Fen Bilimleri");
  expect(subjectRows).toHaveLength(40);
  expect(subjectRows.map(row => [row.q, row.physicalPage])).toEqual(
    Array.from({ length: 40 }, (_, index) => [index + 1, first + ends.findIndex(end => end >= index + 1)]),
  );
});

it("links all 360 AYT science questions to a lesson and verified physical page", () => {
  const rows = osymRows.filter(({ e, test }) => e === "AYT" && test === "Fen Bilimleri");
  expect(rows).toHaveLength(360);
  expect(rows.filter(({ subject }) => subject === "ayt-fizik")).toHaveLength(126);
  expect(rows.filter(({ subject }) => subject === "ayt-kimya")).toHaveLength(117);
  expect(rows.filter(({ subject }) => subject === "ayt-biyoloji")).toHaveLength(117);
  expect(rows.every(({ topic, sharedTytTopics, physicalPage }) =>
    (topic != null || Boolean(sharedTytTopics?.length)) && physicalPage != null,
  )).toBe(true);
});
