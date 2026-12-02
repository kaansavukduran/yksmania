import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { osymRows } from "../src/learning/osym";
import { quotientTangent, quotientTangentExampleTitle, quotientTangentTitle } from "../src/learning/quotientTangent";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

it("draws the quotient and its tangent through the same point for every parameter", () => {
  const graph = sectionFigures["turev-teget"][quotientTangentTitle];
  for (const m of [1, 2, 3, 4]) {
    const model = quotientTangent(m);
    const h = 0.000001;
    const measuredSlope = (model.f(m + h) - model.f(m - h)) / (2 * h);
    expect(measuredSlope).toBeCloseTo(-1 / (2 * m), 7);
    expect(model.slope).toBeCloseTo(measuredSlope, 7);
    expect(model.tangent(m)).toBe(model.f(m));
    expect(model.tangent(0)).toBe(1.5);
    expect(model.f(0)).toBe(2);
    expect(graph.draw(m, 0).els.filter((element) => element.k === "pt").map(({ p }) => p))
      .toEqual([[m * 0.6, 1.8], [0, 2.7]]);
  }
});

it("binds the source and makes the original example available in the sheet", () => {
  const source = osymRows.find(({ y, e, test, q }) => y === 2018 && e === "AYT" && test === "Matematik" && q === 21);
  expect(source).toMatchObject({ a: "C", physicalPage: 30, topic: "detail-476" });
  const example = studyCheatSheet("detail-476")?.examples.find(({ title }) => title === quotientTangentExampleTitle);
  expect(example?.stepFigures?.[0]).toBe(quotientTangentTitle);
});
