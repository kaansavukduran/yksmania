import { expect, it } from "vitest";
import { topicPatternSummary } from "../src/domain/osymPatterns";
import { officialBooklets } from "../src/domain/pastExams";
import { osymRows } from "../src/learning/osym";

// Each entry gives the last question on successive physical pages of the named test.
const sources = [
  { year: 2019, test: "Matematik", first: 26, keyPage: 49, lastQuestions: [4, 8, 12, 16, 20, 24, 27, 31, 35, 39, 40], key: "AEDEABDEAEBACCDADEBABCACDBDBDCCEDBACBECC" },
  { year: 2020, test: "Matematik", first: 25, keyPage: 48, lastQuestions: [4, 9, 13, 16, 20, 24, 28, 31, 33, 36, 40], key: "BBEDDBDAEBDBDCEAECEAECDEDDAADEDCBBCECAAC" },
  { year: 2021, test: "Matematik", first: 26, keyPage: 49, lastQuestions: [4, 8, 12, 16, 20, 23, 26, 30, 33, 36, 40], key: "EDAAACCEDBACCDDCEAEEBBBCDEDCDEDDDBBACADB" },
  { year: 2022, test: "Matematik", first: 26, keyPage: 50, lastQuestions: [4, 8, 12, 15, 19, 23, 26, 30, 33, 36, 39, 40], key: "CBCAEABDBDECCACAADDBEBDABBCCABEBADCEBCED" },
  { year: 2023, test: "Matematik", first: 25, keyPage: 50, lastQuestions: [4, 8, 12, 15, 19, 21, 26, 30, 33, 36, 39, 40], key: "EBAADEDCAEDABBDAEDDCCADBBDBCDBCAECBEAEBC" },
  { year: 2023, test: "Fen Bilimleri", first: 37, keyPage: 50, lastQuestions: [2, 5, 8, 12, 15, 19, 23, 27, 31, 34, 38, 40], key: "DCADCDEBDCCBDCCBDDBABEAABBAEDAEECCAACDDE" },
  { year: 2024, test: "Matematik", first: 26, keyPage: 49, lastQuestions: [4, 8, 12, 16, 20, 23, 26, 30, 33, 37, 40], key: "DCEDCBDABEDADCBEDCECDBAABEBACDBBDCEECABA" },
  { year: 2024, test: "Fen Bilimleri", first: 37, keyPage: 49, lastQuestions: [3, 7, 9, 12, 15, 20, 24, 28, 33, 37, 40], key: "DEBBEBAACBCABCCDABCBADEDCBBEEBCDDEDABECA" },
  { year: 2025, test: "Matematik", first: 26, keyPage: 50, lastQuestions: [4, 7, 10, 14, 18, 22, 26, 30, 33, 37, 40], key: "CEECADBDDDCBCEABCECBBCAADBBDEAEDBBCABDED" },
  { year: 2025, test: "Fen Bilimleri", first: 37, keyPage: 50, lastQuestions: [3, 5, 7, 9, 13, 16, 20, 25, 29, 33, 35, 40], key: "EAEABDADBBAEEBBEEAACEAADBECCEDDECDCBDCBD" },
  { year: 2026, test: "Matematik", first: 28, keyPage: 50, lastQuestions: [4, 8, 12, 16, 20, 24, 28, 32, 35, 39, 40], key: "DAEBCAADADDCCEBEEECDBACECBCBDDABDBBAAEDC" },
  { year: 2026, test: "Fen Bilimleri", first: 39, keyPage: 50, lastQuestions: [3, 5, 9, 14, 19, 23, 27, 32, 37, 40], key: "ACDACCBAAEBCBECCBEDEDBDCBCDBCEDDAEACDEDA" },
];

it.each(sources)("matches $year AYT $test question pages and the printed key on physical page $keyPage", ({ year, test, first, keyPage, lastQuestions, key }) => {
  const booklets = officialBooklets.filter((booklet) => booklet.year === year && booklet.exam === "AYT");
  expect(booklets).toHaveLength(1);
  expect(booklets[0].pages).toBe(keyPage);
  expect(new URL(booklets[0].url).hostname).toBe("dokuman.osym.gov.tr");

  const rows = osymRows.filter((row) => row.y === year && row.e === "AYT" && row.test === test);
  expect(rows.map(({ q }) => q).sort((a, b) => a - b)).toEqual(Array.from({ length: 40 }, (_, i) => i + 1));
  for (const row of rows) {
    expect(row.physicalPage).toBe(first + lastQuestions.findIndex((last) => row.q <= last));
    expect(row.a).toBe(key[row.q - 1]);
  }
});

it("keeps the verified AYT Geometry connections visible without changing TYT question counts", () => {
  const circle = "topic-tyt-geo-cember-aci-040";
  const disc = "topic-tyt-geo-daire-040";
  const solids = "topic-tyt-geo-silindir-koni-kure-040";
  const area = "lesson:alan-donusumleri";
  const sharedRows = osymRows.filter((row) => row.subject === "ayt-geometri" && row.sharedTytTopics);
  expect(sharedRows.map(({ y, q }) => [y, q])).toEqual([
    [2018, 30], [2018, 32], [2018, 39], [2018, 40],
    [2019, 33], [2019, 35], [2019, 36], [2019, 38], [2019, 40],
    [2020, 31], [2020, 32], [2020, 34], [2020, 35], [2020, 40],
    [2021, 35], [2021, 36], [2021, 37], [2021, 40], [2022, 35], [2022, 36], [2022, 39], [2022, 40],
    [2023, 31], [2023, 32], [2023, 33], [2023, 34], [2023, 35], [2023, 36], [2023, 40],
    [2024, 31], [2024, 32], [2024, 33], [2024, 34], [2024, 40],
    [2025, 32], [2025, 33], [2025, 34], [2025, 40],
    [2026, 29], [2026, 32], [2026, 33], [2026, 34], [2026, 40],
  ]);
  for (const [topicId, pairs] of [
    [circle, [[2026, 34], [2025, 33], [2025, 34], [2023, 31], [2023, 36], [2022, 35], [2022, 36], [2021, 37]]],
    [disc, [[2026, 33], [2026, 34], [2025, 34], [2024, 33], [2024, 34], [2023, 35], [2021, 35], [2020, 35], [2019, 38]]],
    [solids, [[2026, 40], [2025, 40], [2022, 40], [2021, 40], [2020, 40], [2019, 40]]],
    ["topic-tyt-geo-dik-prizmalar-032", [[2024, 40], [2023, 40], [2022, 39], [2018, 39], [2018, 40]]],
    ["topic-tyt-geo-cokgenler-032", [[2021, 36], [2020, 34], [2019, 36]]],
    [area, [[2026, 32], [2025, 32]]],
  ] as const) {
    const ayt = topicPatternSummary(osymRows, topicId, "AYT");
    expect(ayt?.matches.map(({ y, q }) => [y, q])).toEqual(pairs);
    const tyt = topicPatternSummary(osymRows, topicId, "TYT");
    const expectedTyt = osymRows.filter(({ e, topic, topic2 }) =>
      e === "TYT" && (topic === topicId || topic2 === topicId));
    expect(tyt?.matches ?? []).toHaveLength(expectedTyt.length);
    expect(tyt?.matches.every((row) => row.e === "TYT") ?? true).toBe(true);
  }
});

it("keeps the verified AYT Mathematics connections in the relevant TYT lessons", () => {
  const sharedRows = osymRows.filter((row) => row.subject === "ayt-matematik" && row.sharedTytTopics);
  expect(sharedRows.map(({ y, q }) => [y, q])).toEqual([
    [2018, 2], [2018, 3], [2018, 4], [2018, 5], [2018, 6], [2018, 15], [2018, 16],
    [2019, 2], [2019, 3], [2019, 4], [2019, 5], [2019, 6], [2019, 11], [2019, 18], [2019, 19], [2019, 20],
    [2020, 1], [2020, 2], [2020, 3], [2020, 4], [2020, 5], [2020, 6], [2020, 7], [2020, 8], [2020, 9],
    [2020, 12], [2020, 17], [2020, 25], [2020, 26],
    [2021, 1], [2021, 2], [2021, 3], [2021, 4], [2021, 8], [2021, 11], [2021, 14], [2021, 15], [2021, 16],
    [2022, 1], [2022, 2], [2022, 3], [2022, 4], [2022, 8], [2022, 12], [2022, 13], [2022, 14], [2022, 15],
    [2023, 1], [2023, 2], [2023, 3], [2023, 4], [2023, 5], [2023, 6], [2023, 7], [2023, 8], [2023, 9], [2023, 10],
    [2023, 12], [2023, 13], [2023, 14], [2024, 1], [2024, 2], [2024, 3], [2024, 4],
    [2024, 8], [2024, 9], [2024, 14], [2024, 15], [2024, 16],
    [2025, 1], [2025, 2], [2025, 3], [2025, 4], [2025, 5], [2025, 6], [2025, 9], [2025, 10], [2025, 14], [2025, 15], [2025, 16],
    [2026, 1], [2026, 2], [2026, 3], [2026, 4], [2026, 5], [2026, 9], [2026, 10], [2026, 14], [2026, 15], [2026, 16],
  ]);
  for (const [topic, pairs] of [
    ["detail-205", [[2026, 3], [2025, 3], [2023, 6], [2020, 6], [2019, 11]]],
    ["detail-208", [[2026, 2], [2026, 10], [2024, 2]]],
    ["detail-222", [[2026, 9], [2025, 9], [2024, 9], [2020, 9], [2019, 4], [2019, 18]]],
    ["detail-224", [[2026, 10], [2025, 9], [2024, 9], [2023, 10], [2022, 8], [2021, 8], [2019, 6], [2018, 5], [2018, 6]]],
  ] as const) {
    expect(topicPatternSummary(osymRows, topic, "AYT")?.matches.map(({ y, q }) => [y, q])).toEqual(pairs);
    expect(topicPatternSummary(osymRows, topic, "TYT")?.matches.every((row) => row.e === "TYT")).toBe(true);
  }
});
