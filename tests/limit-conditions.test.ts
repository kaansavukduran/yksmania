import { expect, it } from "vitest";
import { lessonGuides, studyGuide } from "../src/learning/guides";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { osymRows } from "../src/learning/osym";
import { sectionFigures } from "../src/learning/sectionFigures/registry";
import { continuityJointsTitle, jointLimits, limitNeighborhood, quotientLimitTitle, rationalizationScope } from "../src/learning/limitConditions";
import { limitHistoryTitle } from "../src/learning/limitHistory";

const lesson = "ayt-limit-sureklilik";

it("separates the two point values and tests the zero denominator with a genuine counterexample", () => {
  const { fNear, gNear, fAtPoint, gAtPoint } = limitNeighborhood;
  for (const common of [0, 2]) {
    for (const x of [0.99, 0.999, 1.001, 1.01]) {
      expect(fNear(x, common) - gNear(x, common)).toBeCloseTo(x - 1, 12);
      expect(fNear(x, common) / gNear(x, common) - 1).toBeCloseTo((x - 1) / (common + x - 1), 12);
    }
    expect(fAtPoint(common) - gAtPoint(common)).toBe(2);
    const points = sectionFigures[lesson][quotientLimitTitle].draw(common, 0).els.filter((element) => element.k === "pt");
    expect(points.map(({ p, hollow }) => [p, Boolean(hollow)])).toEqual([
      [[1, common], true], [[1, common + 1], false], [[1, common - 1], false],
    ]);
  }
});

it("finds the unique slope and carries both joins into the plotted endpoints", () => {
  for (const slope of [-2, -1, 0]) {
    expect(jointLimits.left(-1)).toBe(6);
    expect(jointLimits.middle(-1, slope)).toBe(6);
    expect(jointLimits.right(2)).toBe(3);
    expect(jointLimits.middle(2, slope) === 3).toBe(slope === -1);
    const points = sectionFigures[lesson][continuityJointsTitle].draw(slope, 1).els.filter((element) => element.k === "pt");
    expect(points.map(({ p, hollow }) => [p, Boolean(hollow)])).toEqual([
      [[-1, 6], false], [[2, slope * 3 + 6], false], ...(slope === -1 ? [] : [[[2, 3], true]]),
    ]);
  }
});

it("preserves previous examples, labels optional rationalization in both views, and verifies booklet pages", () => {
  const accepted = lessonGuides.get(lesson)!;
  const guide = studyGuide(lesson)!;
  const sheet = studyCheatSheet("detail-474")!;
  expect(guide.sections.map(({ title }) => title)).toEqual([
    ...accepted.sections.map(({ title }) => title), quotientLimitTitle, continuityJointsTitle, limitHistoryTitle,
  ]);
  expect(guide.examples.slice(0, accepted.examples.length).map(({ title, answer }) => [title, answer]))
    .toEqual(accepted.examples.map(({ title, answer }) => [title, answer]));
  expect(guide.examples.find(({ title }) => title === "Eşlenik")?.scopeNote).toBe(rationalizationScope);
  expect(sheet.examples.find(({ title }) => title === "Eşlenik")?.scopeNote).toBe(rationalizationScope);
  expect(sheet.examples.slice(-3).map(({ stepFigures }) => stepFigures?.[0]))
    .toEqual([quotientLimitTitle, continuityJointsTitle, limitHistoryTitle]);
  const source = osymRows.filter((row) => row.y === 2018 && row.e === "AYT" && row.test === "Matematik" && [17, 18].includes(row.q));
  expect(source.map(({ q, a, physicalPage, topic }) => [q, a, physicalPage, topic]))
    .toEqual([[17, "B", 29, "detail-474"], [18, "E", 29, "detail-474"]]);
});
