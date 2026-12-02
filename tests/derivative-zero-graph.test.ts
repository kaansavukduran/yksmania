import { expect, it } from "vitest";
import { osymRows } from "../src/learning/osym";
import { studyGuide } from "../src/learning/guides";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { gardenAreaTitle } from "../src/learning/gardenArea";
import { derivativeSignTitle } from "../src/learning/derivativeSign";
import { discreteRevenueTitle } from "../src/learning/discreteRevenue";
import { quotientTangentTitle } from "../src/learning/quotientTangent";
import { derivativeZeroTitle, shiftedDerivative, shiftedFunction } from "../src/learning/derivativeZeroGraph";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

it("draws the derivative of the same function in all four slider states", () => {
  const graph = sectionFigures["turev-teget"][derivativeZeroTitle];
  for (const shift of [-2, -1, 0, 1]) {
    for (const x of [0, 1, 2, 3, 4]) {
      const h = 0.000001;
      const measured = (shiftedFunction(x + h, shift) - shiftedFunction(x - h, shift)) / (2 * h);
      expect(measured).toBeCloseTo(shiftedDerivative(x, shift), 5);
    }
    for (const [step, model] of [shiftedDerivative, shiftedFunction].entries()) {
      const points = graph.draw(shift, step).els.filter((element) => element.k === "pt");
      expect(points.map(({ p }) => p)).toEqual([0, 2, 4].map((x) => [x, model(x, shift)]));
    }
  }
  expect([0, 2, 4].map((x) => shiftedFunction(x, 0))).toEqual([0, 3, 5]);
  expect([0, 2, 4].map((x) => shiftedFunction(x, -2))).toEqual([0, -1, -3]);
});

it("keeps earlier derivative models and binds physical page 30 to the existing topic", () => {
  expect(studyGuide("turev-teget")?.sections.slice(-5).map(({ title }) => title))
    .toEqual([derivativeSignTitle, gardenAreaTitle, derivativeZeroTitle, discreteRevenueTitle, quotientTangentTitle]);
  expect(studyCheatSheet("detail-476")?.examples.slice(-3).map(({ stepFigures }) => stepFigures?.[0]))
    .toEqual([derivativeZeroTitle, discreteRevenueTitle, quotientTangentTitle]);
  const source = osymRows.find(({ y, e, test, q }) => y === 2018 && e === "AYT" && test === "Matematik" && q === 19);
  expect(source).toMatchObject({ a: "A", physicalPage: 30, topic: "detail-476" });
});
