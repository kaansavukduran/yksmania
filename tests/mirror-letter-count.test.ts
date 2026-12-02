import { expect, it } from "vitest";
import { topicPatternSummary } from "../src/domain/osymPatterns";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { mirrorLetterCount, mirrorLetterExampleTitle, mirrorLetterTitle } from "../src/learning/mirrorLetterCount";
import { osymRows } from "../src/learning/osym";

it("counts only the three independent choices and adds both distinct starts", () => {
  expect(mirrorLetterCount(2, false)).toMatchObject({ outer: 2, inner: 3, count: 12 });
  expect(mirrorLetterCount(2, true)).toMatchObject({ outer: 3, inner: 2, count: 18 });
  expect(mirrorLetterCount(4, false).count).toBe(48);
  expect(mirrorLetterCount(4, true).count).toBe(36);
  const vowels = ["A", "E"];
  const consonants = ["K", "M", "R"];
  const alphabet = [...vowels, ...consonants];
  const matches = alphabet.flatMap((a) => alphabet.flatMap((b) => alphabet.map((c) => [a, b, c, b, a])))
    .filter((word) => word.every((letter, index) => index === 0 || vowels.includes(letter) !== vowels.includes(word[index - 1])));
  expect(new Set(matches.map((letters) => letters.join(""))).size).toBe(30);
});

it("connects the question page and the independent worked sheet", () => {
  const topic = "topic-tyt-mat-permutasyon-kaynak-032";
  expect(topicPatternSummary(osymRows, topic, "AYT")?.matches).toContainEqual(expect.objectContaining({
    y: 2018, e: "AYT", test: "Matematik", q: 15, a: "B", physicalPage: 29,
  }));
  expect(studyCheatSheet(topic)?.examples.find(({ title }) => title === mirrorLetterExampleTitle)?.stepFigures)
    .toEqual([mirrorLetterTitle, undefined, undefined]);
});
