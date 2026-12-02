import { expect, it } from "vitest";
import { boatCargoFigure, boatCargoState } from "../src/learning/buoyancyBoatCargo";

it("separates the boat force from total displacement and the tank water height", () => {
  const loaded = boatCargoState(true);
  const unloaded = boatCargoState(false);
  expect(loaded.boatLift).toBeCloseTo(28, 10);
  expect(unloaded.boatLift).toBeCloseTo(20, 10);
  expect(loaded.boatDisplacement).toBeCloseTo(2.8, 10);
  expect(unloaded.boatDisplacement).toBeCloseTo(2, 10);
  expect(loaded.totalDisplacement - unloaded.totalDisplacement).toBeCloseTo(0.7, 10);
  expect(unloaded.waterHeight).toBeCloseTo(15, 10);
  for (const [index, state] of [loaded, unloaded].entries()) {
    const { els } = boatCargoFigure.draw(0, index);
    const [tankWater, , , wettedHull] = els.filter((element) => element.k === "poly");
    const ball = els.find((element) => element.k === "circle")!;
    expect(tankWater.ps[2][1]).toBeCloseTo(state.waterHeight, 10);
    const submergedHeight = wettedHull.ps[2][1] - wettedHull.ps[1][1];
    const hullWidth = wettedHull.ps[1][0] - wettedHull.ps[0][0];
    expect(submergedHeight * hullWidth * 25 / 1000).toBeCloseTo(state.boatDisplacement, 10);
    expect(4 * Math.PI * ball.r ** 3 / 3).toBeCloseTo(100, 10);
    if (index === 0) expect(ball.c[1] - ball.r).toBeGreaterThan(state.waterHeight);
    else {
      expect(ball.c[1] - ball.r).toBeCloseTo(0, 10);
      expect(ball.c[1] + ball.r).toBeLessThan(state.waterHeight);
    }
  }
});
