import { expect, test } from "vitest";
import { electroscopeContact } from "../src/learning/mebiElectroscopeContact";

test.each([
  [-22, -8, "Daha çok açılır"],
  [-18, -6, "Açıklık aynı kalır"],
  [-10, -2, "Daha az açılır"],
  [-6, 0, "Kapanır"],
  [2, 4, "Daha az açılır"],
  [6, 6, "Açıklık aynı kalır"],
  [10, 8, "Daha çok açılır"],
] as const)("eşit sığada gelen yük %s nC iken yük korunur", (incoming, sharedCharge, observation) => {
  expect(electroscopeContact(incoming)).toEqual({ total: 6 + incoming, sharedCharge, observation });
});
