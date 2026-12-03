import { expect, it } from "vitest";
import { topicPatternSummary } from "../src/domain/osymPatterns";
import { officialBooklets } from "../src/domain/pastExams";
import { osymRows } from "../src/learning/osym";

const endByPage = [
  [2020, 44, [3, 7, 11, 16, 20, 22, 25, 27, 30, 33, 34, 36, 38, 40]],
  [2021, 45, [4, 7, 11, 15, 18, 20, 22, 25, 28, 30, 32, 34, 36, 38, 40]],
  [2022, 45, [4, 8, 13, 17, 21, 24, 27, 29, 31, 33, 34, 36, 38, 40]],
  [2023, 42, [4, 7, 12, 16, 20, 23, 27, 29, 32, 34, 36, 38, 40]],
  [2024, 43, [4, 7, 11, 15, 18, 22, 25, 27, 31, 33, 36, 38, 40]],
  [2025, 43, [4, 7, 11, 15, 18, 20, 22, 25, 28, 30, 33, 34, 36, 40]],
  [2026, 45, [4, 6, 9, 13, 17, 19, 21, 23, 25, 29, 33, 36, 38, 40]],
] as const;

it.each(endByPage)("links each %i Turkish item to the physical page where the question starts", (year, keyPage, pageEnds) => {
  const booklet = officialBooklets.find(book => book.exam === "TYT" && book.year === year);
  expect(booklet?.pages).toBe(keyPage);
  expect(new URL(booklet!.url).hostname).toBe("dokuman.osym.gov.tr");
  const matches = osymRows.filter(row => row.y === year && row.e === "TYT" && row.test === "Türkçe");
  const exact = Array.from({ length: 40 }, (_, index) => {
    const q = index + 1;
    return [q, 3 + pageEnds.findIndex(end => end >= q)];
  });
  expect(matches.map(row => [row.q, row.physicalPage])).toEqual(exact);
});

it("keeps all 360 Turkish records directly linked to their teaching topic with a source page", () => {
  const rows = osymRows.filter(row => row.e === "TYT" && row.subject === "tyt-turkce");
  expect(rows).toHaveLength(360);
  expect(rows.every(row => row.topic != null && row.physicalPage != null)).toBe(true);
  const pairedParagraphs = topicPatternSummary(osymRows, "detail-280", "TYT")?.matches;
  expect(pairedParagraphs?.filter(row => row.q === 40 && row.y >= 2020)).toHaveLength(7);
});
