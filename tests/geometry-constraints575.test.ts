import { expect, it } from "vitest";
import { cubeSide, cutCornerMeasures, cutDepthChoices, heightPicks, sidesFromHeights } from "../src/learning/geometryConstraints";
import { topicPatternSummary } from "../src/domain/osymPatterns";
import { osymRows } from "../src/learning/osym";

it("accepts only the candidate whose reciprocal side lengths close the triangle", () => {
  expect(heightPicks.map(height => sidesFromHeights(height).possible)).toEqual([false,true,false,false]);
  const accepted = sidesFromHeights(6);
  expect(accepted.weights).toEqual([12,10,5]);
  expect(accepted.orderedHeights.map((height,index) => height * accepted.weights[index])).toEqual([60,60,60]);
});

it("separates cut volume, new exposed faces and the removed piece's area", () => {
  expect(cutCornerMeasures(3,4)).toEqual({
    width:3, depth:4, base:12, sideA:24, sideB:32, removedVolume:96, surfaceLoss:24, pieceSurface:136, remainderVolume:416, remainderSurface:360,
  });
  for (let width = 2; width <= 6; width++) for (const depth of cutDepthChoices) {
    const m = cutCornerMeasures(width,depth);
    const topAndBottom = 2 * (cubeSide ** 2 - width * depth);
    const perimeter = 2 * cubeSide + (cubeSide - width) + (cubeSide - depth) + width + depth;
    expect(m.remainderSurface).toBe(topAndBottom + perimeter * cubeSide);
    expect(m.remainderVolume).toBe((cubeSide ** 2 - width * depth) * cubeSide);
  }
});

it.each([
  [32,34,"B","topic-tyt-geo-ucgen-esitsizligi-031"],
  [40,36,"A","topic-tyt-geo-dik-prizmalar-032"],
] as const)("attaches 2024 AYT question %s to its shared lesson", (q,physicalPage,a,topic) => {
  const row = osymRows.find(row => row.y === 2024 && row.e === "AYT" && row.test === "Matematik" && row.q === q);
  expect(row).toMatchObject({ subject:"ayt-geometri", physicalPage, a, topic: null, sharedTytTopics:[topic] });
  expect(topicPatternSummary(osymRows, topic, "AYT")?.matches).toContain(row);
  expect(topicPatternSummary(osymRows, topic, "TYT")?.matches ?? []).not.toContain(row);
});
