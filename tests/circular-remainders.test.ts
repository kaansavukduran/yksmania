import { expect, it } from "vitest";
import { topicPatternSummary } from "../src/domain/osymPatterns";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { circleRemainderExampleTitle, circleRemainderTitle, circularStation } from "../src/learning/circularRemainders";
import { osymRows } from "../src/learning/osym";

it("counts the starting station as zero and finds the remainder after all complete laps", () => {
  expect(circularStation(0, 2)).toEqual({ travelled: 0, laps: 0, remainder: 0, station: "A" });
  expect(circularStation(11, 2)).toEqual({ travelled: 22, laps: 3, remainder: 4, station: "E" });
  expect(circularStation(11, 1).station).toBe("F");
  expect(circularStation(11, 3).station).toBe("D");
  expect(circularStation(2, 2).station).toBe(circularStation(11, 2).station);
  expect(circularStation(12, 2).station).toBe("A");
});

it("links the official numbered item and the independent example to the same skill", () => {
  expect(topicPatternSummary(osymRows, "detail-200", "AYT")?.matches).toContainEqual(expect.objectContaining({
    y: 2018, e: "AYT", test: "Matematik", q: 4, a: "C", physicalPage: 26, sharedTytTopics: ["detail-200"],
  }));
  const sheet = studyCheatSheet("detail-200");
  expect(sheet?.examples.find(({ title }) => title === circleRemainderExampleTitle)?.stepFigures)
    .toEqual([circleRemainderTitle, undefined, undefined]);
});
