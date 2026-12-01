import { expect, it } from "vitest";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

it("swaps the heat-transfer direction and keeps energy constant for two equal heat capacities", () => {
  const model = sectionFigures["isi-ve-sicaklik"]["Isı nereye akar, denge ne zaman oluşur?"];
  expect(model.steps).toEqual(["A daha sıcak", "B daha sıcak", "A ve B eşit"]);
  const [ab, ba, equal] = [0, 1, 2].map((step) => model.draw(0, step));
  expect(ab.readout?.[1]).toContain("A’dan B’ye");
  expect(ba.readout?.[1]).toContain("B’den A’ya");
  expect(equal.readout?.[1]).toContain("Net ısı aktarımı yok");
  const curves = (frame: typeof ab) => frame.els.flatMap((element) => element.k === "poly" && element.open ? [element.ps] : []);
  const curvesAB = curves(ab);
  const curvesBA = curves(ba);
  expect(curvesAB).toEqual([curvesBA[1], curvesBA[0]]);
  const [hot, cold] = curvesAB;
  expect(hot).toHaveLength(41);
  hot.forEach((point, index) => {
    expect(point[0]).toBe(cold[index][0]);
    expect((point[1] + cold[index][1]) / 0.06).toBeCloseTo(100, 11);
    if (index > 0) expect(point[1] - cold[index][1]).toBeLessThan(hot[index - 1][1] - cold[index - 1][1]);
  });
  expect(curves(equal)).toHaveLength(1);
  expect(curves(equal)[0].every((point) => point[1] === 50 * 0.06)).toBe(true);
  const transferArrows = (frame: typeof ab) => frame.els.filter((element) => element.k === "vec" && element.bold);
  expect(transferArrows(ab)).toEqual([expect.objectContaining({ a: hot[5], b: cold[5] })]);
  expect(transferArrows(ba)).toEqual([expect.objectContaining({ a: curvesBA[1][5], b: curvesBA[0][5] })]);
  expect(transferArrows(equal)).toHaveLength(0);
});
