import { describe, expect, test } from "vitest";
import { bellCycleTitle, bellPhases, electromagnetUseSupplements, electromagnetUses } from "../src/learning/electromagnetUses";
import { electromagnetUseFigures } from "../src/learning/sectionFigures/electromagnetUseFigures";

describe("elektromıknatıs uygulamaları", () => {
  test("altı farklı düzenek giriş ve çıkışıyla okunabilir", () => {
    expect(electromagnetUseSupplements[0].table?.rows).toEqual([
      ["İbreli ölçü aleti", "Ölçülecek akım", "İbrenin sapması"],
      ["Maglev", "Denetlenen bobin akımı", "Temassız askıda kalma"],
      ["Elektrikli zil", "Kapalı devrede akım", "Vuruş ve dönüş"],
      ["Hoparlör", "Değişken akım", "Ses dalgası"],
      ["Dinamik mikrofon", "Ses dalgası", "Elektrik sinyali"],
      ["Elektrik motoru", "Devreden geçen akım", "Milin dönmesi"],
    ]);
    expect(new Set(electromagnetUses.map(item => item.step)).size).toBe(6);
  });

  test("zil kontağı, bobin akımı ve kol konumu aynı üç duruma bağlıdır", () => {
    expect(bellPhases.map(({ contactClosed, current, arm }) => [contactClosed, current, arm])).toEqual([
      [true, true, false],
      [false, false, true],
      [true, true, false],
    ]);
    for (const [index, phase] of bellPhases.entries()) {
      expect(electromagnetUseFigures[bellCycleTitle].draw(0, index).readout).toEqual([phase.detail]);
    }
  });
});
