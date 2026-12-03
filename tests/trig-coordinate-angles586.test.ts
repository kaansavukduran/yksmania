import { expect, it } from "vitest";
import { chordAngle, chordRadius, curveAngle, curveFirstX } from "../src/learning/trigCoordinateAngles";

it("takes both chord squares from the moved point and reduces to tangent of the half-angle", () => {
  for (let angle = 15; angle <= 75; angle += 15) {
    const model = chordAngle(angle);
    expect(model.x ** 2 + model.y ** 2).toBeCloseTo(chordRadius ** 2);
    expect(model.ratio).toBeCloseTo(Math.tan(angle * Math.PI / 360));
  }
  expect(chordAngle(60).ratio).toBeCloseTo(1 / Math.sqrt(3));
});

it("obtains the angle difference from the two rays, not the slope of their secant", () => {
  for (let x = 2; x <= 4; x += 0.5) {
    const model = curveAngle(x);
    expect(model.firstSlope).toBeCloseTo(1 / curveFirstX ** 2);
    expect(model.secondSlope).toBeCloseTo(1 / x ** 2);
    expect(model.tangent).toBeCloseTo(Math.tan(Math.atan(model.firstSlope) - Math.atan(model.secondSlope)));
  }
  expect(curveAngle(3).tangent).toBeCloseTo(27 / 85);
});
