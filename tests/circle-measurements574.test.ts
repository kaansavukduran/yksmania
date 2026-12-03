import { expect, it } from "vitest";
import { archMarkerHeight, archMeasurements, servedSlices, wireArc, wireLength } from "../src/learning/circleMeasurements";
import { topicPatternSummary } from "../src/domain/osymPatterns";
import { osymRows } from "../src/learning/osym";

it("uses the same rectangle, circle and twofold triangle at every angle", () => {
  for (let degrees = 25; degrees <= 65; degrees++) {
    const m = archMeasurements(degrees);
    expect(m.diagonal ** 2).toBeCloseTo(4 * m.halfWidth ** 2 + m.height ** 2, 11);
    expect(m.radius ** 2).toBeCloseTo(m.halfWidth ** 2 + m.height ** 2, 11);
    expect(archMarkerHeight / (m.diagonal / 2)).toBeCloseTo(Math.sin(degrees * Math.PI / 180), 12);
  }
  expect(archMeasurements(30).diagonal).toBeCloseTo(6, 12);
});

it("compares the chosen fractions of both circles using square radii", () => {
  expect(servedSlices(9)).toMatchObject({ outerAreaPi: 86.4, innerAreaPi: 32.4 });
  expect(servedSlices(9).ratio).toBeCloseTo(8 / 3, 12);
  expect(servedSlices(12).ratio).toBeCloseTo(1.5, 12);
  expect(servedSlices(6).ratio).toBeCloseTo(6, 12);
});

it("keeps arc length fixed and computes the rise from the chord", () => {
  for (let degrees = 60; degrees <= 180; degrees += 5) {
    const m = wireArc(degrees);
    expect(m.radius * Math.PI * degrees / 180).toBeCloseTo(wireLength, 12);
    expect(m.rise).toBeCloseTo(m.radius - Math.sqrt(m.radius ** 2 - m.halfChord ** 2), 10);
  }
  expect(wireArc(90).rise).toBeCloseTo(24 - 12 * Math.sqrt(2), 12);
  expect(wireArc(180).rise).toBeCloseTo(12, 12);
});

it.each([
  [31, 34, "B", "topic-tyt-geo-trigonometrik-oranlar-040"],
  [33, 34, "D", "topic-tyt-geo-daire-040"],
  [34, 35, "C", "topic-tyt-geo-daire-040"],
] as const)("connects 2024 AYT Geometry question %s to its physical page and shared lesson", (q, physicalPage, a, topic) => {
  const row = osymRows.find(row => row.y === 2024 && row.e === "AYT" && row.test === "Matematik" && row.q === q);
  expect(row).toMatchObject({ subject: "ayt-geometri", physicalPage, a, topic: null, sharedTytTopics: [topic], form: "şekil" });
  expect(topicPatternSummary(osymRows, topic, "AYT")?.matches).toContain(row);
  expect(topicPatternSummary(osymRows, topic, "TYT")?.matches ?? []).not.toContain(row);
});
