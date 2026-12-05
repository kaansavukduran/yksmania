import { expect, test } from "vitest";
import { hydraulicPistonStart, hydraulicValveAreas, hydraulicValveState } from "../src/learning/mebiHydraulicValve";

test("compares separated arms and finds the first flow direction", () => {
  const higherLeft = hydraulicValveState(200, false);
  expect([higherLeft.leftPressure, higherLeft.rightPressure, higherLeft.incomingFlow]).toEqual([28, 23, "sağa"]);
  const higherRight = hydraulicValveState(100, false);
  expect([higherRight.leftPressure, higherRight.rightPressure, higherRight.incomingFlow]).toEqual([18, 23, "sola"]);
  expect(hydraulicValveState(150, false)).toEqual({
    leftDepth: .8, rightDepth: .8, leftPressure: 23, rightPressure: 23, incomingFlow: "yok",
  });
});

test("equalizes base pressures at equilibrium without creating or losing water", () => {
  const { left, right } = hydraulicValveAreas;
  for (const force of [100, 125, 150, 175, 200]) {
    const equilibrium = hydraulicValveState(force, true);
    expect(equilibrium.leftPressure).toBeCloseTo(equilibrium.rightPressure, 12);
    expect(left * equilibrium.leftDepth + right * equilibrium.rightDepth).toBeCloseTo((left + right) * hydraulicPistonStart, 12);
    expect(equilibrium.rightDepth - equilibrium.leftDepth).toBeCloseTo((force - 150) / 100, 12);
  }
});
