import { expect, it } from "vitest";
import { pastExamReferencesForTopic } from "../src/domain/pastExams";
import { rowsForTopic, rowsWithoutTopic } from "../src/domain/osymPatterns";
import { osymRows } from "../src/learning/osym";

const sourceAngles = "topic-tyt-geo-acilar-kaynak-pekitirme-032";
const triangleAngles = "topic-tyt-geo-ucgende-acilar-031";
const angles = "topic-tyt-geo-temel-acilar-031";
const rightTriangle = "topic-tyt-geo-dik-ucgen-031";
const rectangle = "topic-tyt-geo-paralelkenar-ozel-dortgenler-032";
const trapezoid = "topic-tyt-geo-yamuk-deltoid-032";

const checked = [
  [2018, 34, 31, "D", rectangle],
  [2019, 35, 33, "C", angles],
  [2020, 34, 33, "D", rectangle],
  [2020, 35, 34, "E", rectangle],
  [2020, 36, 34, "C", trapezoid],
  [2021, 37, 36, "B", rectangle, rightTriangle],
  [2022, 31, 33, "D", angles],
  [2022, 35, 34, "C", rectangle],
  [2023, 36, 33, "A", rectangle],
  [2024, 31, 34, "D", sourceAngles],
  [2024, 32, 34, "E", triangleAngles],
  [2024, 36, 35, "D", rectangle],
  [2024, 37, 36, "A", trapezoid],
  [2025, 31, 32, "D", angles],
  [2025, 37, 34, "B", rectangle],
  [2026, 37, 35, "E", rectangle],
] as const;

it("pins each diagram and answer key to the source page and the skills the question uses", () => {
  for (const [year, number, page, key, topic, relatedTopic = null] of checked) {
    const row = osymRows.find((item) => item.e === "TYT"
      && item.subject === "tyt-geometri" && item.y === year && item.q === number);
    expect(row).toMatchObject({
      a: key,
      form: "şekil",
      physicalPage: page,
      topic,
      topic2: relatedTopic,
    });
    if (topic) expect(rowsForTopic(osymRows, topic)).toContain(row);
    if (relatedTopic) expect(rowsForTopic(osymRows, relatedTopic)).toContain(row);
  }
});

it("retains both 2024 angle questions in their existing solved-source cards", () => {
  const verified = [
    [sourceAngles, 31, "D"],
    [triangleAngles, 32, "E"],
  ] as const;
  for (const [topic, question, answer] of verified) {
    expect(pastExamReferencesForTopic(topic)).toContainEqual(expect.objectContaining({
      bookletId: "2024-tyt", test: "Temel Matematik", question, page: 34, answerPage: 43, answer,
    }));
    const listed = rowsForTopic(osymRows, topic).filter(({ y, e, test, q }) =>
      y === 2024 && e === "TYT" && test === "Temel Matematik" && q === question);
    expect(listed).toEqual([expect.objectContaining({ a: answer, physicalPage: 34, form: "şekil" })]);
  }
  expect(rowsWithoutTopic(osymRows, "tyt-geometri")).toEqual([]);
});
