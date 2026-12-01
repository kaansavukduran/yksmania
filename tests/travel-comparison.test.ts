import { expect, it } from "vitest";
import { travelComparisonAt, travelComparisonFigure } from "../src/learning/travelComparison";

it("counts time spent waiting, riding and transferring from one readiness time", () => {
  const [bus, rail] = travelComparisonAt(55);
  expect(bus).toMatchObject({ arrival: 60, moving: 50, waiting: 10, fare: 45, arrivesByLimit: false });
  expect(rail).toMatchObject({ arrival: 50, moving: 35, waiting: 15, fare: 65, arrivesByLimit: true });
  for (const route of [bus, rail]) expect(route.moving + route.waiting).toBe(route.arrival);
});

it("includes an arrival exactly at the limit and updates the drawing readout", () => {
  expect(travelComparisonAt(49).map(({ arrivesByLimit }) => arrivesByLimit)).toEqual([false, false]);
  expect(travelComparisonAt(50).map(({ arrivesByLimit }) => arrivesByLimit)).toEqual([false, true]);
  expect(travelComparisonAt(60).map(({ arrivesByLimit }) => arrivesByLimit)).toEqual([true, true]);
  expect(travelComparisonFigure.draw(60, 2).readout).toContain(
    "A · Otobüs: 09:00 varış. 50 dk araçta, 10 dk bekleme, 45 TL. Zamanında.",
  );
});
