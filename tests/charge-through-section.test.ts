import { expect, test } from "vitest";
import { chargeThroughSection } from "../src/learning/chargeThroughSection";

test("eksi yükün ters yöndeki hareketi pozitif taşıyıcıyla aynı akım yönünü verir", () => {
  expect(chargeThroughSection(0, 2)).toEqual({ rightCharge: 0, leftCharge: -6, netRightCharge: 6, current: 3 });
  expect(chargeThroughSection(1, 2)).toEqual({ rightCharge: 4, leftCharge: -6, netRightCharge: 10, current: 5 });
  expect(chargeThroughSection(1, 5)).toEqual({ rightCharge: 10, leftCharge: -15, netRightCharge: 25, current: 5 });
});
