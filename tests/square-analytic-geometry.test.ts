import { expect, it } from "vitest";
import { osymRows } from "../src/learning/osym";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import {
  analyticSide, reflectionSquare, squareBisection, squareBisectionExampleTitle, squareBisectionTitle,
  squareReflection, squareReflectionExampleTitle, squareReflectionTitle,
} from "../src/learning/squareAnalyticGeometry";

it("preserves the half-area for every slope and computes the separate axis intercept", () => {
  for (const [slope, xIntercept] of [[-0.75, 7], [-0.5, 9], [-0.25, 15]]) {
    const model = squareBisection(slope);
    const left = model.height(0);
    const right = model.height(analyticSide);
    expect(analyticSide * (left + right) / 2).toBe(model.halfArea);
    expect(analyticSide * (analyticSide - (left + right) / 2)).toBe(model.halfArea);
    expect(model.height(analyticSide / 2)).toBe(analyticSide / 2);
    expect(model.height(xIntercept)).toBe(0);
    expect(model.xIntercept).toBe(xIntercept);
  }
});

it("applies the operations in order and matches an independent reflection matrix", () => {
  for (const angle of [30, 45, 60]) {
    const model = squareReflection(angle);
    const twiceAngle = 2 * (90 - angle) * Math.PI / 180;
    const c = Math.cos(twiceAngle);
    const s = Math.sin(twiceAngle);
    expect(model.states).toHaveLength(4);
    model.states[3].forEach(([x, y], index) => {
      const [u, v] = reflectionSquare[index];
      expect(x).toBeCloseTo(u * c + v * s, 10);
      expect(y).toBeCloseTo(u * s - v * c, 10);
    });
    expect(model.fixed).toEqual(angle === 45 ? ["A", "C"] : []);
  }
});

it("links the verified question pages and the new visual examples", () => {
  const rows = osymRows.filter(({ y, e, test, q }) => y === 2018 && e === "AYT" && test === "Matematik" && [31, 33, 34, 35].includes(q));
  expect(rows.map(({ q, a, physicalPage, topic }) => [q, a, physicalPage, topic])).toEqual([
    [31, "C", 33, "detail-404"], [33, "E", 34, "detail-404"], [34, "D", 34, "detail-407"], [35, "B", 34, "detail-405"],
  ]);
  expect(studyCheatSheet("detail-404")?.examples.find(({ title }) => title === squareBisectionExampleTitle)?.stepFigures?.[0])
    .toBe(squareBisectionTitle);
  expect(studyCheatSheet("detail-405")?.examples.find(({ title }) => title === squareReflectionExampleTitle)?.stepFigures?.[0])
    .toBe(squareReflectionTitle);
});
