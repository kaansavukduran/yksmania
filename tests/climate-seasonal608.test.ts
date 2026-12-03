import { expect, it } from "vitest";
import { seasonalClimateMeasures, seasonalClimateProfiles, seasonalClimateSupplement } from "../src/learning/mgmClimateNormals334";

it("uses the same twelve monthly normals for the annual totals and seasonal shares", () => {
  const [ankara, antalya] = seasonalClimateProfiles;
  for (const profile of seasonalClimateProfiles) {
    expect(profile.temperature).toHaveLength(12);
    expect(profile.precipitation).toHaveLength(12);
  }
  expect(seasonalClimateMeasures(ankara)).toEqual({ temperatureSpread: 23.4, rainTotal: 413.6, winter: 118.4, winterShare: 28.6 });
  expect(seasonalClimateMeasures(antalya)).toEqual({ temperatureSpread: 19.2, rainTotal: 1059.4, winter: 595, winterShare: 56.2 });
  expect(seasonalClimateSupplement.table.rows).toHaveLength(12);
  expect(seasonalClimateSupplement.table.rows[11]).toEqual(["Aralık", "2,8", "43,2", "11,4", "271,7"]);
});
