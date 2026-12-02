import { expect, it } from "vitest";
import {
  mapScale, rangeExampleTitle, rangeFigure, rangeTitle, reachableVillages, scaleExampleTitle, scaleFigure, scaleTitle,
} from "../src/learning/coordinateMaps";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { osymRows } from "../src/learning/osym";

it("shares one coordinate set between the distances, range circle and inside markers", () => {
  expect(reachableVillages(4).map(({ label, squared, inside }) => [label, squared, inside])).toEqual([
    ["A", 8, true], ["B", 13, true], ["C", 17, false], ["D", 10, true], ["E", 18, false],
  ]);
  expect(reachableVillages(Math.sqrt(13)).find(({ label }) => label === "B")?.inside).toBe(true);
  for (const radius of [2.5, 4, 5]) {
    const { els } = rangeFigure.draw(radius, 0);
    expect(els.find(({ k }) => k === "circle")).toMatchObject({ c: [0, 0], r: radius });
    const markers = els.filter((el) => el.k === "pt").filter(({ label }) => label !== "O");
    expect(markers.map(({ label, p, hollow }) => [label, p, hollow])).toEqual(
      reachableVillages(radius).map(({ label, point, inside }) => [label, point, !inside]),
    );
  }
  expect(rangeFigure.draw(2.5, 0).readout?.[1]).toBe("Bu sınırda hiçbir noktaya ulaşılamaz.");
  expect(rangeFigure.draw(5, 0).readout?.[1]).toBe("En uzak ulaşılabilir nokta E.");
});

it("uses coordinate deltas for both right triangles and one scale for both routes", () => {
  expect(mapScale(6)).toMatchObject({ ab: 10, ac: 13, unitKm: 0.6 });
  expect(mapScale(6).acKm).toBeCloseTo(7.8);
  expect(mapScale(9).acKm).toBeCloseTo(11.7);
  expect(scaleFigure.draw(6, 0).els.find(({ k }) => k === "right")).toMatchObject({
    o: [10, 8], p: [2, 8], q: [10, 14],
  });
  expect(scaleFigure.draw(6, 1).els.find(({ k }) => k === "right")).toMatchObject({
    o: [7, 8], p: [2, 8], q: [7, 20],
  });
});

it("connects the lesson examples and authentic booklet anchors without adding practice cards", () => {
  const rows = osymRows.filter(({ y, e, test, q }) => y === 2018 && e === "TYT" && test === "Temel Matematik" && [35, 38].includes(q));
  expect(rows.map(({ q, a, physicalPage, topic }) => [q, a, physicalPage, topic])).toEqual([
    [35, "B", 32, "detail-138"],
    [38, "A", 33, "detail-138"],
  ]);
  const sheet = studyCheatSheet("detail-138");
  for (const [example, figure] of [[rangeExampleTitle, rangeTitle], [scaleExampleTitle, scaleTitle]]) {
    expect(sheet?.sections.some(({ title }) => title === figure)).toBe(true);
    expect(sheet?.examples.find(({ title }) => title === example)?.stepFigures).toContain(figure);
  }
});
