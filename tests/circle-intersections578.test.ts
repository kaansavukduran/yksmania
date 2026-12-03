import { expect, it } from "vitest";
import { centersGap, discRadius, scaledCircles, visibleDisc } from "../src/learning/circleIntersections";
import { osymRows } from "../src/learning/osym";
import { topicPatternSummary } from "../src/domain/osymPatterns";

it("calculates both chord endpoints at the same circle radius", () => {
  for (let height = 0.5; height <= discRadius; height += 0.5) {
    const cut = visibleDisc(height);
    expect(Math.hypot(cut.halfChord,cut.centerToLine)).toBeCloseTo(discRadius,12);
    expect(cut.width).toBe(2*cut.halfChord);
  }
  expect(visibleDisc(1)).toEqual({ centerToLine:4, halfChord:3, width:6 });
  expect(visibleDisc(5).width).toBe(10);
});

it("makes both tangencies from the same fixed center distance", () => {
  expect([1,2,3,4,5,6].map(scale => scaledCircles(scale).state)).toEqual([
    "ayrı","ayrı","dıştan teğet","iki noktada kesişir","içten teğet","iç içe",
  ]);
  expect(scaledCircles(3).outerSum).toBe(centersGap);
  expect(scaledCircles(5).innerDifference).toBe(centersGap);
});

it.each([
  [2021,35,35,"B","topic-tyt-geo-daire-040"],
  [2021,37,36,"C","topic-tyt-geo-cember-aci-040"],
  [2022,35,35,"C","topic-tyt-geo-cember-aci-040"],
] as const)("opens the AYT %s question %s record in its verified shared lesson", (y,q,physicalPage,a,topic) => {
  const row = osymRows.find(row => row.y === y && row.e === "AYT" && row.test === "Matematik" && row.q === q);
  expect(row).toMatchObject({ a, physicalPage, subject:"ayt-geometri",topic:null,sharedTytTopics:[topic] });
  expect(topicPatternSummary(osymRows,topic,"AYT")?.matches).toContain(row);
  expect(topicPatternSummary(osymRows,topic,"TYT")?.matches ?? []).not.toContain(row);
});
