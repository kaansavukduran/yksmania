import { expect, it } from "vitest";
import { osymRows } from "../src/learning/osym";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { boxFaceAreas, equalTankVolumes, faceExampleTitle, faceFigure, faceTitle, tankExampleTitle, tankTitle } from "../src/learning/solidMeasurements";

it("derives the three complements from the actual six faces in the net", () => {
  expect(boxFaceAreas(3)).toEqual({ red: 12, blue: 15, yellow: 20, total: 94, complements: [82, 79, 74] });
  for (let height = 2; height <= 6; height++) {
    const { total, complements } = boxFaceAreas(height);
    for (let step = 0; step <= 3; step++) {
      const faces = faceFigure.draw(height, step).els.filter((element) => element.k === "poly");
      expect(faces).toHaveLength(6);
      const sum = faces.filter(({ fill }) => fill).reduce((area, { ps }) =>
        area + (ps[1][0] - ps[0][0]) * (ps[2][1] - ps[1][1]), 0);
      expect(sum).toBe(complements[step] ?? total);
    }
    expect(complements.reduce((a, b) => a + b, 0) * 2 / 5).toBe(total);
  }
});

it("keeps top areas and water levels consistent with equal volumes", () => {
  for (let ratio = 2; ratio <= 6; ratio++) {
    const { outerRadius, annularDepth, innerAreaPi, ringAreaPi, volumePi } = equalTankVolumes(ratio);
    expect(outerRadius ** 2 - innerAreaPi).toBeCloseTo(ringAreaPi, 10);
    expect(Math.PI * annularDepth * (outerRadius ** 2 - innerAreaPi)).toBeCloseTo(Math.PI * volumePi, 10);
    expect(6 / annularDepth).toBeCloseTo(ratio, 10);
  }
  expect(equalTankVolumes(4).outerRadius / 2).toBe(Math.sqrt(5));
});

it("pins the source key and both lesson figures to the corresponding study sheet", () => {
  const rows = osymRows.filter(({ y, e, test, q }) => y === 2018 && e === "TYT" && test === "Temel Matematik" && [39, 40].includes(q));
  expect(rows.map(({ q, a, physicalPage, topic }) => [q, a, physicalPage, topic])).toEqual([
    [39, "C", 33, "topic-tyt-geo-dik-prizmalar-032"],
    [40, "B", 33, "topic-tyt-geo-silindir-koni-kure-040"],
  ]);
  for (const [topic, example, figure] of [
    ["topic-tyt-geo-dik-prizmalar-032", faceExampleTitle, faceTitle],
    ["topic-tyt-geo-silindir-koni-kure-040", tankExampleTitle, tankTitle],
  ]) {
    const sheet = studyCheatSheet(topic);
    expect(sheet?.sections.some(({ title }) => title === figure)).toBe(true);
    expect(sheet?.examples.find(({ title }) => title === example)?.stepFigures).toContain(figure);
  }
});
