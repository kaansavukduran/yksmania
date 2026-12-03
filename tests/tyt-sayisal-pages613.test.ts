import { expect, it } from "vitest";
import { officialBooklets } from "../src/domain/pastExams";
import { osymRows } from "../src/learning/osym";

const pageEnds = [
  [2020, "Temel Matematik", 24, 44, [4, 8, 12, 15, 18, 22, 25, 28, 31, 34, 38, 40]],
  [2020, "Fen Bilimleri", 36, 44, [2, 5, 7, 10, 14, 17, 20]],
  [2021, "Temel Matematik", 26, 45, [4, 8, 10, 13, 17, 20, 23, 25, 29, 33, 37, 40]],
  [2021, "Fen Bilimleri", 38, 45, [3, 6, 10, 14, 19, 20]],
  [2022, "Temel Matematik", 25, 45, [3, 7, 11, 15, 18, 22, 26, 29, 32, 35, 37, 39, 40]],
  [2022, "Fen Bilimleri", 38, 45, [3, 5, 8, 12, 17, 20]],
  [2023, "Temel Matematik", 23, 42, [3, 6, 9, 14, 18, 20, 24, 27, 31, 34, 38, 40]],
  [2023, "Fen Bilimleri", 35, 42, [3, 6, 10, 14, 18, 20]],
  [2024, "Temel Matematik", 24, 43, [3, 7, 9, 11, 15, 18, 21, 23, 26, 29, 33, 36, 40]],
  [2024, "Fen Bilimleri", 37, 43, [4, 6, 11, 16, 20]],
  [2025, "Temel Matematik", 24, 43, [3, 7, 9, 13, 18, 21, 24, 27, 31, 35, 37, 40]],
  [2025, "Fen Bilimleri", 36, 43, [3, 6, 9, 12, 16, 20]],
  [2026, "Temel Matematik", 25, 45, [4, 8, 11, 15, 17, 21, 25, 27, 30, 34, 37, 40]],
  [2026, "Fen Bilimleri", 37, 45, [2, 5, 8, 11, 15, 18, 20]],
] as const;

it.each(pageEnds)("%i %s records open their exact physical booklet pages", (year, section, first, key, ends) => {
  const book = officialBooklets.find(b => b.exam === "TYT" && b.year === year);
  expect(book?.pages).toBe(key);
  expect(new URL(book!.url).hostname).toBe("dokuman.osym.gov.tr");
  const rows = osymRows.filter(row => row.e === "TYT" && row.y === year && row.test === section);
  const count = section === "Temel Matematik" ? 40 : 20;
  expect(rows.map(row => [row.q, row.physicalPage])).toEqual(
    Array.from({ length: count }, (_, index) => [index + 1, first + ends.findIndex(end => end >= index + 1)]),
  );
});

it("links all indexed 2018–2026 questions to a lesson and verified physical booklet page", () => {
  expect(osymRows).toHaveLength(1845);
  expect(osymRows.every(row => row.physicalPage != null)).toBe(true);
  const historic = osymRows.filter(row => !row.topic && !row.topic2 && !row.sharedTytTopics?.length);
  expect(historic).toHaveLength(9);
  expect(historic.every(row => Boolean(row.relatedAytTopics?.length))).toBe(true);
});
