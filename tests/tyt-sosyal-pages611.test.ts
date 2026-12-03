import { expect, it } from "vitest";
import { officialBooklets } from "../src/domain/pastExams";
import { osymRows } from "../src/learning/osym";

const pageEnds = [
  [2020, 17, 44, [4, 9, 13, 17, 20, 23, 25]],
  [2021, 18, 45, [2, 6, 10, 14, 17, 20, 23, 25]],
  [2022, 17, 45, [4, 8, 11, 15, 18, 20, 23, 25]],
  [2023, 16, 42, [4, 8, 12, 15, 18, 21, 25]],
  [2024, 16, 43, [3, 7, 10, 13, 15, 19, 22, 25]],
  [2025, 17, 43, [4, 7, 11, 15, 19, 22, 25]],
  [2026, 17, 45, [4, 8, 11, 14, 16, 19, 21, 25]],
] as const;

it.each(pageEnds)("links every %i Social Sciences row to its physical question page", (year, first, key, ends) => {
  const book = officialBooklets.find(b => b.exam === "TYT" && b.year === year);
  expect(book?.pages).toBe(key);
  expect(new URL(book!.url).hostname).toBe("dokuman.osym.gov.tr");
  const subjectRows = osymRows.filter(row => row.y === year && row.e === "TYT" && row.test === "Sosyal Bilimler");
  expect(subjectRows).toHaveLength(25);
  expect(subjectRows.map(row => [row.q, row.physicalPage])).toEqual(
    Array.from({ length: 25 }, (_, index) => [index + 1, first + ends.findIndex(end => end >= index + 1)]),
  );
});

it("links all 225 indexed TYT social questions to their subjects and physical pages", () => {
  const rows = osymRows.filter(({ e, test }) => e === "TYT" && test === "Sosyal Bilimler");
  expect(rows).toHaveLength(225);
  expect(rows.every(({ topic, physicalPage }) => topic != null && physicalPage != null)).toBe(true);
  expect(rows.filter(({ subject }) => subject === "tyt-felsefe")).toHaveLength(90);
});
