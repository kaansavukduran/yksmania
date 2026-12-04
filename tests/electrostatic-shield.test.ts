import { expect, test } from "vitest";
import { electrostaticShield } from "../src/learning/electrostaticShield";

test.each([-5, 0, 5])("sabit %s N/C dış alanda ideal boşluk ekranlanır", field => {
  expect(electrostaticShield(field)).toEqual({ external: field, induced: field === 0 ? 0 : -field, cavity: 0 });
});
