import { expect, it } from "vitest";
import {
  pazarcikCityLevels, pazarcikMagnitude, seismicIntensitySupplement,
} from "../src/learning/mebiSeismicIntensity";

it("keeps the reviewed PAGER local classes separate from the single USGS event magnitude", () => {
  expect(pazarcikMagnitude).toBe(7.8);
  expect(pazarcikCityLevels.map(({ city, level }) => [city, level.numeral])).toEqual([
    ["Adana", "VI"], ["Gaziantep", "VII"], ["Antakya", "IX"],
  ]);
  expect(seismicIntensitySupplement.table.rows.map(([city, classification]) => [city, classification.split(" · ")[0]])).toEqual([
    ["Adana", "VI"], ["Gaziantep", "VII"], ["Antakya", "IX"],
  ]);
});
