import { expect, test } from "vitest";
import { materialReflectionAt } from "../src/learning/mebiMaterialColor";

test("keeps light input and the surface reflectance independent", () => {
  expect(materialReflectionAt(0, 100).reflected).toEqual([85, 85, 85]);
  expect(materialReflectionAt(1, 100).reflected).toEqual([5, 5, 5]);
  expect(materialReflectionAt(2, 100).reflected).toEqual([9, 35, 10]);
  expect(materialReflectionAt(2, 50).reflected).toEqual([9, 17.5, 5]);
  expect(materialReflectionAt(2, 0).reflected).toEqual([9, 0, 0]);
  expect(materialReflectionAt(3, 0).reflected).toEqual([55, 0, 0]);
});
