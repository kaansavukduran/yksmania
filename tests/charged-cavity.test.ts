import { expect, test } from "vitest";
import { conductorCavity } from "../src/learning/chargedCavity";

test.each([3, -3])("yalıtılmış iletken ve cisim toplam %s nC'yi korur", charge => {
  const outside = conductorCavity(charge, 0);
  const inside = conductorCavity(charge, 1);
  const touched = conductorCavity(charge, 2);
  expect(outside).toEqual({ body: charge, innerSurface: 0, outerSurface: 0 });
  expect(inside).toEqual({ body: charge, innerSurface: -charge, outerSurface: charge });
  expect(touched).toEqual({ body: 0, innerSurface: 0, outerSurface: charge });
  for (const { body, innerSurface, outerSurface } of [outside, inside, touched]) {
    expect(body + innerSurface + outerSurface).toBe(charge);
  }
});
