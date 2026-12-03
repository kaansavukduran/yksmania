import { expect, it } from "vitest";
import { polygonDotPairs, projectionLength, unitU, unitV } from "../src/learning/historicalVectors";
import { osymRows } from "../src/learning/osym";

it("compares the actual dot products for all unordered polygon edge pairs", () => {
  for (const sides of [5, 6, 7, 8]) {
    const directions = Array.from({ length: sides }, (_, index) => 2 * Math.PI * index / sides);
    const positive = directions.flatMap((first, index) => directions.slice(index + 1)
      .map(second => Math.cos(first) * Math.cos(second) + Math.sin(first) * Math.sin(second))
    ).filter(dot => dot > 1e-12).length;
    expect(polygonDotPairs(sides, 1).positive).toBe(positive);
    expect(polygonDotPairs(sides, 3).total).toBe(sides * (sides - 1) / 2);
  }
  expect(polygonDotPairs(8, 2)).toMatchObject({ angle: 90, sign: "sıfır" });
  expect(polygonDotPairs(6, 3)).toMatchObject({ angle: 180, sign: "negatif" });
});

it("recovers signed projections from the drawn vector in the rotated basis", () => {
  for (const second of [-4, -2, 0, 2, 4]) {
    const { x, y, length } = projectionLength(4, second);
    expect(x * unitU[0] + y * unitU[1]).toBeCloseTo(4, 12);
    expect(x * unitV[0] + y * unitV[1]).toBeCloseTo(second, 12);
    expect(Math.hypot(x, y)).toBeCloseTo(length, 12);
  }
});

it("keeps both 2018 references on the verified physical page with their context", () => {
  const rows = osymRows.filter(({ y, e, test, q }) => y === 2018 && e === "AYT" && test === "Matematik" && (q === 37 || q === 38));
  expect(rows.map(({ q, a, physicalPage, topic }) => [q, a, physicalPage, topic])).toEqual([
    [37, "A", 35, "detail-405"], [38, "B", 35, "detail-404"],
  ]);
  expect(rows.every(({ scopeNote }) => scopeNote?.includes("Tarihsel") && scopeNote.includes("2026"))).toBe(true);
});
