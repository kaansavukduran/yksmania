import { expect, it } from "vitest";
import { formedIdentityExamples, mebiChangeSupplements, observedProperties, retainedIdentityExamples } from "../src/learning/mebiChangeExamples";

it("accounts for the source examples and separates properties from changes", () => {
  expect([retainedIdentityExamples.length, observedProperties.length, formedIdentityExamples.length]).toEqual([12, 2, 15]);
  expect(new Set([...retainedIdentityExamples, ...observedProperties, ...formedIdentityExamples].map(([example]) => example)).size).toBe(29);
  expect(retainedIdentityExamples.find(([example]) => example.includes("ayran"))?.[1]).toContain("seyreltir");
  expect(formedIdentityExamples.find(([example]) => example.includes("yoğurt"))?.[1]).toContain("laktik asit");
  expect(observedProperties.map(([example]) => example)).toEqual(["Metalin ısı ve elektrik iletimi", "Gökkuşağının oluşması"]);
  expect(mebiChangeSupplements.map(({ table }) => table.rows.length)).toEqual([12, 2, 15]);
});
