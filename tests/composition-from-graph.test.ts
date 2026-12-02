import { expect, it } from "vitest";
import { topicPatternSummary } from "../src/domain/osymPatterns";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { compositionFromGraphExampleTitle, compositionFromGraphTitle, compositionValues } from "../src/learning/compositionFromGraph";
import { osymRows } from "../src/learning/osym";

it("follows both composition orders and preserves the original exams", () => {
  for (const x of [0.2, 0.4, 0.8]) {
    const firstG = compositionValues(x, 0);
    const firstF = compositionValues(x, 1);
    expect(firstG.first).toBe("g");
    expect(firstF.first).toBe("f");
    expect(firstG.output).toBeCloseTo(2.5 - x / 2);
    expect(firstF.output).toBeCloseTo(2 - x / 2);
  }
  const historical = topicPatternSummary(osymRows, "detail-463", "TYT")?.matches;
  expect(historical?.filter(({ y }) => y === 2019).map(({ e, y, q, a, physicalPage, topic }) => [e, y, q, a, physicalPage, topic]))
    .toEqual([["TYT", 2019, 14, "A", 27, null], ["TYT", 2019, 15, "A", 27, null]]);
  expect(topicPatternSummary(osymRows, "detail-463", "AYT")?.matches.every(({ e }) => e === "AYT")).toBe(true);
  expect(studyCheatSheet("detail-463")?.examples.find(({ title }) => title === compositionFromGraphExampleTitle)?.stepFigures)
    .toContain(compositionFromGraphTitle);
});
