import { expect, test } from "vitest";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { atmosphereProtectionTitle, earthFieldSupplements, magnetosphereTitle, particleShielding, particleStages } from "../src/learning/earthFieldEvidence";
import { earthFieldFigures } from "../src/learning/sectionFigures/earthFieldFigures";

test("distinguishes the photographed glow, a charged particle route and UV absorption", () => {
  expect(particleStages.map(stage => stage.label)).toEqual(["Gündüz tarafı", "Kutup bölgesi", "Işıma"]);
  expect(particleShielding.map(stage => stage.effect)).toEqual([
    "Manyetik kuvvet hareket yönünü değiştirebilir.",
    "Atmosferdeki ozon, morötesinin önemli bir bölümünü soğurur.",
  ]);
  for (const [index, stage] of particleStages.entries()) {
    expect(earthFieldFigures[magnetosphereTitle].draw(0, index).readout).toEqual([stage.detail]);
  }
  for (const [index, stage] of particleShielding.entries()) {
    expect(earthFieldFigures[atmosphereProtectionTitle].draw(0, index).readout).toEqual([stage.route]);
  }
  expect(earthFieldSupplements[0].paragraphs.join(" ")).toMatch(/iç çekirdeği katıdır.*dış çekirdek sıvıdır/);
  expect(createHash("sha256").update(readFileSync(new URL("../src/assets/aurora-saint-lawrence-nasa.jpg", import.meta.url))).digest("hex")).toBe(
    "616cca0f4210173ec066455fa1359cdcd42f78d0f1d7de74d74e100da86c7555",
  );
});
