import { expect, it } from "vitest";
import { topicPatternSummary } from "../src/domain/osymPatterns";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { osymRows } from "../src/learning/osym";
import { triangleBearingExampleTitle, triangleBearingTitle, triangleRoute } from "../src/learning/triangleBearing";

it("forms the isosceles triangle and turns to the correct side of north", () => {
  expect(triangleRoute(210)).toMatchObject({ atB: 60, atA: 60, returned: 330, westOfNorth: 30 });
  expect(triangleRoute(230)).toMatchObject({ atB: 40, atA: 70, returned: 340, westOfNorth: 20 });
  expect(triangleRoute(250)).toMatchObject({ atB: 20, atA: 80, returned: 350, westOfNorth: 10 });
  for (const heading of [210, 220, 230, 240, 250]) {
    const { a, b, c, returned } = triangleRoute(heading);
    expect(Math.hypot(b[0] - a[0], b[1] - a[1])).toBeCloseTo(Math.hypot(c[0] - b[0], c[1] - b[1]), 12);
    expect(returned).toBeGreaterThan(270);
    expect(returned).toBeLessThan(360);
  }
});

it("uses the verified source anchor and the independent worked lesson in both routes", () => {
  const lesson = "tyt-geo-ucgende-acilar-031";
  const topic = `topic-${lesson}`;
  expect(topicPatternSummary(osymRows, topic, "AYT")?.matches).toContainEqual(expect.objectContaining({
    y: 2018, e: "AYT", test: "Matematik", q: 30, physicalPage: 33, a: "A", sharedTytTopics: [topic],
  }));
  expect(studyGuide(lesson)?.sections.find(({ title }) => title === triangleBearingTitle)?.figureTitle).toBe(triangleBearingTitle);
  expect(studyCheatSheet(topic)?.examples.find(({ title }) => title === triangleBearingExampleTitle)?.stepFigures)
    .toEqual([triangleBearingTitle, undefined, undefined]);
});
