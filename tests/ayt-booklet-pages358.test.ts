import { expect, it } from "vitest";
import { officialBooklets } from "../src/domain/pastExams";
import { osymRows } from "../src/learning/osym";

// Each entry gives the last question on successive physical pages of the named test.
const sources = [
  { year: 2025, test: "Matematik", first: 26, lastQuestions: [4, 7, 10, 14, 18, 22, 26, 30, 33, 37, 40], key: "CEECADBDDDCBCEABCECBBCAADBBDEAEDBBCABDED" },
  { year: 2025, test: "Fen Bilimleri", first: 37, lastQuestions: [3, 5, 7, 9, 13, 16, 20, 25, 29, 33, 35, 40], key: "EAEABDADBBAEEBBEEAACEAADBECCEDDECDCBDCBD" },
  { year: 2026, test: "Matematik", first: 28, lastQuestions: [4, 8, 12, 16, 20, 24, 28, 32, 35, 39, 40], key: "DAEBCAADADDCCEBEEECDBACECBCBDDABDBBAAEDC" },
  { year: 2026, test: "Fen Bilimleri", first: 39, lastQuestions: [3, 5, 9, 14, 19, 23, 27, 32, 37, 40], key: "ACDACCBAAEBCBECCBEDEDBDCBCDBCEDDAEACDEDA" },
];

it.each(sources)("matches $year AYT $test question pages and the printed key on physical page 50", ({ year, test, first, lastQuestions, key }) => {
  const booklets = officialBooklets.filter((booklet) => booklet.year === year && booklet.exam === "AYT");
  expect(booklets).toHaveLength(1);
  expect(booklets[0].pages).toBe(50);
  expect(new URL(booklets[0].url).hostname).toBe("dokuman.osym.gov.tr");

  const rows = osymRows.filter((row) => row.y === year && row.e === "AYT" && row.test === test);
  expect(rows.map(({ q }) => q).sort((a, b) => a - b)).toEqual(Array.from({ length: 40 }, (_, i) => i + 1));
  for (const row of rows) {
    expect(row.physicalPage).toBe(first + lastQuestions.findIndex((last) => row.q <= last));
    expect(row.a).toBe(key[row.q - 1]);
  }
});
