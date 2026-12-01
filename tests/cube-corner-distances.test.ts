import { expect, it } from "vitest";
import { topicPatternSummary } from "../src/domain/osymPatterns";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { cubeCornerDistance, cubeCornerExampleTitle, cubeCornerTitle } from "../src/learning/cubeCornerDistances";
import { studyGuide } from "../src/learning/guides";
import { osymRows } from "../src/learning/osym";

it("uses three perpendicular coordinate differences and gives linear distance scaling", () => {
  expect(cubeCornerDistance(0, 2)).toMatchObject({ dx: 6, dy: 2, dz: 2, distanceSquared: 44 });
  expect(cubeCornerDistance(1, 2)).toMatchObject({ dx: 4, dy: 2, dz: 4, distanceSquared: 36 });
  for (const form of [0, 1]) {
    expect(cubeCornerDistance(form, 3).distanceSquared).toBe(9 * cubeCornerDistance(form, 1).distanceSquared);
  }
  const componentSquares = [0, 1, 4];
  const sums = componentSquares.flatMap((a) => componentSquares.flatMap((b) => componentSquares.map((c) => a + b + c)));
  expect(sums).not.toContain(7);
});

it("serves the verified shared booklet anchor, example and figure", () => {
  const lesson = "tyt-geo-dik-prizmalar-032";
  const topic = `topic-${lesson}`;
  expect(topicPatternSummary(osymRows, topic, "AYT")?.matches).toContainEqual(expect.objectContaining({
    y: 2018, e: "AYT", test: "Matematik", q: 39, physicalPage: 36, a: "A", sharedTytTopics: [topic],
  }));
  expect(studyGuide(lesson)?.sections.find(({ title }) => title === cubeCornerTitle)?.figureTitle).toBe(cubeCornerTitle);
  expect(studyCheatSheet(topic)?.examples.find(({ title }) => title === cubeCornerExampleTitle)?.stepFigures)
    .toEqual([cubeCornerTitle, undefined, undefined]);
});
