import { describe, expect, it } from "vitest";
import { rowsWithoutTopic, topicPatternSummary } from "../src/domain/osymPatterns";
import { osymRows } from "../src/learning/osym";

const choose = "topic-tyt-mat-kombinasyon-kaynak-034";
const probability = "topic-tyt-mat-olasilik-kaynak-036";
const permutation = "topic-tyt-mat-permutasyon-kaynak-032";
const verified = [
  [2018, 15, 25, "B", null, null],
  [2020, 13, 27, "B", null, null],
  [2020, 14, 27, "A", null, null],
  [2020, 29, 32, "B", permutation, null],
  [2020, 30, 32, "B", probability, permutation],
  [2021, 29, 34, "B", choose, null],
  [2021, 30, 35, "E", probability, choose],
  [2022, 29, 32, "A", choose, null],
  [2022, 30, 33, "B", probability, null],
  [2022, 12, 28, "B", null, null],
  [2022, 26, 31, "A", "detail-210", null],
  [2022, 28, 32, "D", "detail-210", null],
  [2023, 12, 26, "B", null, null],
  [2023, 29, 31, "C", choose, null],
  [2023, 30, 31, "B", probability, choose],
  [2024, 25, 32, "C", choose, null],
  [2024, 29, 33, "E", choose, null],
  [2024, 30, 34, "B", probability, choose],
  [2025, 9, 26, "A", "detail-210", null],
  [2025, 20, 29, "B", "detail-210", null],
  [2025, 25, 31, "D", "detail-210", null],
  [2025, 26, 31, "B", "detail-210", null],
  [2025, 28, 32, "A", "detail-210", null],
] as const;

describe("verified TYT math booklet pages", () => {
  it.each(verified)("keeps %s TYT question %s and its source and study placement", (year, q, physicalPage, answer, topic, topic2) => {
    const rows = osymRows.filter(r => r.y === year && r.e === "TYT" && r.test === "Temel Matematik" && r.q === q);
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({ subject: "tyt-matematik", physicalPage, a: answer, topic, topic2 });
    if (topic) expect(rowsWithoutTopic(osymRows, "tyt-matematik")).not.toContain(rows[0]);
  });

  it("records the source table and diagram and preserves the cross-exam boundary", () => {
    const math2023 = osymRows.filter(r => r.y === 2023 && r.e === "TYT" && r.test === "Temel Matematik");
    expect(math2023.find(r => r.q === 29)?.form).toBe("tablo");
    expect(math2023.find(r => r.q === 30)?.form).toBe("şekil");
    for (const [year, question] of [[2018, 15], [2020, 13], [2020, 14], [2022, 12], [2023, 12]]) {
      const historical = osymRows.find(r => r.y === year && r.e === "TYT" && r.test === "Temel Matematik" && r.q === question);
      expect(historical?.relatedAytTopics).toEqual(year === 2018 ? ["detail-464", "detail-463"] : ["detail-463"]);
      expect(topicPatternSummary(osymRows, "detail-463", "TYT")?.matches).toContain(historical);
      expect(topicPatternSummary(osymRows, "detail-463", "AYT")?.matches).not.toContain(historical);
    }
  });
});
