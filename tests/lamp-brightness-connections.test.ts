import { expect, it } from "vitest";
import { lampBrightness, lampBrightnessSupplement } from "../src/learning/lampBrightnessConnections";

it("satisfies both loop voltages and current balance with K and L parallel before M", () => {
  for (const source of [12, 18, 24]) {
    const [k, l, m] = lampBrightness(0, source);
    expect(k.voltage + m.voltage).toBeCloseTo(source);
    expect(l.voltage + m.voltage).toBeCloseTo(source);
    expect(m.current).toBeCloseTo(k.current + l.current);
    expect(m.power).toBeCloseTo(4 * k.power);
    expect(k.power).toBeCloseTo(l.power);
  }
});

it("keeps K at the source voltage while halving the voltage and quartering the power of L and M", () => {
  for (const source of [12, 18, 24]) {
    const before = lampBrightness(1, source);
    const after = lampBrightness(2, source);
    expect(after[0]).toEqual(before[0]);
    expect(after[1].current).toBeCloseTo(after[2].current);
    expect(after[1].voltage + after[2].voltage).toBeCloseTo(source);
    for (const index of [1, 2]) {
      expect(after[index].power).toBeCloseTo(before[index].power / 4);
    }
  }
  expect(lampBrightnessSupplement.table.rows).toEqual([
    ["K ve L paralel, M seri", "6 W", "6 W", "24 W"],
    ["Şekil I · Üçü paralel", "54 W", "54 W", "54 W"],
    ["Şekil II · L ile M seri", "54 W", "13,5 W", "13,5 W"],
  ]);
});
