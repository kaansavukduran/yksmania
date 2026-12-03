import { expect, it } from "vitest";
import { topicPatternSummary } from "../src/domain/osymPatterns";
import { officialBooklets } from "../src/domain/pastExams";
import { osymRows } from "../src/learning/osym";

it.each([
  { year: 2018, question: 16, page: 42, key: "C", bookPages: 50, shared: ["detail-177"], topic: null },
  { year: 2018, question: 26, page: 44, key: "C", bookPages: 50, shared: ["detail-7"], topic: null },
  { year: 2018, question: 34, page: 46, key: "D", bookPages: 50, shared: [], topic: "detail-289" },
  { year: 2021, question: 30, page: 45, key: "D", bookPages: 49, shared: [], topic: "detail-291" },
  { year: 2023, question: 30, page: 45, key: "A", bookPages: 50, shared: ["detail-7", "detail-8"], topic: null },
])("links verified $year AYT Science question $question from p$page with key $key", ({ year, question, page, key, bookPages, shared, topic }) => {
  const booklets = officialBooklets.filter(({ exam, year: candidate }) => exam === "AYT" && candidate === year);
  expect(booklets).toHaveLength(1);
  expect(booklets[0].pages).toBe(bookPages);
  expect(new URL(booklets[0].url).hostname).toBe("dokuman.osym.gov.tr");
  const rows = osymRows.filter(({ y, e, test, q }) => y === year && e === "AYT" && test === "Fen Bilimleri" && q === question);
  expect(rows).toHaveLength(1);
  const [row] = rows;
  expect(row).toMatchObject({ a: key, physicalPage: page, topic });
  expect(row.sharedTytTopics ?? []).toEqual(shared);
  for (const id of shared) {
    expect(topicPatternSummary(osymRows, id, "AYT")?.matches).toContain(row);
    expect(topicPatternSummary(osymRows, id, "TYT")?.matches ?? []).not.toContain(row);
  }
  if (topic) expect(topicPatternSummary(osymRows, topic, "AYT")?.matches).toContain(row);
});
