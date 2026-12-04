import { expect, test } from "vitest";
import { twoSphereInduction } from "../src/learning/twoSphereInduction";

test.each([-1, 1])("çubuğun işareti %s iken iki kürenin toplam yükü sıfır", sign => {
  const states = [0, 1, 2, 3].map(stage => twoSphereInduction(sign, stage));
  expect(states.map(({ near, far }) => near + far)).toEqual([0, 0, 0, 0]);
  expect(states.map(({ near }) => near)).toEqual([0, -4 * sign, -4 * sign, 0]);
  expect(states.map(({ rodNear }) => rodNear)).toEqual([false, true, false, false]);
  expect(states.map(({ separated }) => separated)).toEqual([false, false, true, true]);
});
