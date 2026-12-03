import { expect, it } from "vitest";
import { projectedSpaceLengths, projectionSide } from "../src/learning/historicalSpaceProjection";
import { osymRows } from "../src/learning/osym";

it("finds equal point-to-plane distances and their square product", () => {
  expect(projectedSpaceLengths(6)).toEqual({ length: Math.sqrt(45), product: 45 });
  for (let height = 2; height <= 8; height++) {
    const { product, length } = projectedSpaceLengths(height);
    const first = Math.hypot(projectionSide, height, 0);
    const second = Math.hypot(projectionSide / 2, height, projectionSide * Math.sqrt(3) / 2);
    expect(first).toBeCloseTo(second, 12);
    expect(length).toBe(first);
    expect(product).toBeCloseTo(first * second, 12);
  }
});

it("keeps the last historical geometry record at the official question page", () => {
  const record = osymRows.find(({ y, e, test, q }) => y === 2018 && e === "AYT" && test === "Matematik" && q === 40);
  expect(record).toMatchObject({
    a: "E", physicalPage: 36, topic: null,
    sharedTytTopics: ["topic-tyt-geo-dik-prizmalar-032"],
    scopeNote: expect.stringContaining("Tarihsel"),
  });
});
