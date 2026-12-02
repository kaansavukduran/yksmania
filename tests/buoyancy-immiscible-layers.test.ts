import { expect, it } from "vitest";
import { liquidLayersFigure, liquidLayersState, liquidSlopeFigure } from "../src/learning/buoyancyImmiscibleLayers";

it("uses mass per litre for both actual graph slopes", () => {
  const [k, l] = liquidSlopeFigure.draw(0, 0).els.filter((element) => element.k === "seg");
  const slope = ({ a, b }: typeof k) => (b[1] - a[1]) / (b[0] - a[0]);
  expect(slope(k)).toBeCloseTo(1, 9);
  expect(slope(l)).toBeCloseTo(0.8, 9);
});

it("conserves both weight balance and the lower liquid volume in every layer state", () => {
  const expected = [[0.6, 0], [0.4, 0.25], [0.2, 0.5], [0, 0.75], [0, 0.75]];
  expected.forEach(([kLitres, lLitres], index) => {
    const percent = index * 25;
    const state = liquidLayersState(percent);
    expect(state.bottomDisplacement).toBeCloseTo(kLitres, 9);
    expect(state.upperDisplacement).toBeCloseTo(lLitres, 9);
    expect(state.bottomForce + state.upperForce).toBeCloseTo(6, 9);
    const polygons = liquidLayersFigure.draw(percent, 0).els.filter((e) => e.k === "poly");
    const tankFloor = polygons[0].ps[0][1];
    const interfaceY = polygons[0].ps[2][1];
    const tankWidth = polygons[0].ps[1][0] - polygons[0].ps[0][0];
    const solid = polygons.find((e) => e.fill === "muted")!;
    const solidWidth = solid.ps[1][0] - solid.ps[0][0];
    const blockHeight = solid.ps[2][1] - solid.ps[1][1];
    const kArea = tankWidth * (interfaceY - tankFloor) - solidWidth * blockHeight * kLitres;
    expect(kArea).toBeCloseTo(6.2 * 3.4 - 1.4 * 2 * 0.6, 9);
    expect(state.topHeight - state.blockBottom).toBeCloseTo(blockHeight * (kLitres + lLitres), 9);
  });
});
