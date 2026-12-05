import type { WorkedExample } from "./guides/types";
import { formatOhmMeasurement as f } from "./ohmFixedResistance";

export const lampBrightnessTitle = "Bağlantı değişince hangi lamba daha parlak olur?";
export const lampBrightnessExampleTitle = "K’nın gerilimi aynı, L ve M’ninki yarıya iner";
export const lampResistance = 6;
export const lampNames = ["K", "L", "M"] as const;
export const lampBrightnessLayouts = [
  { name: "K ve L paralel, M seri", fractions: [1 / 3, 1 / 3, 2 / 3] },
  { name: "Şekil I · Üçü paralel", fractions: [1, 1, 1] },
  { name: "Şekil II · L ile M seri", fractions: [1, 1 / 2, 1 / 2] },
] as const;

export function lampBrightness(layout: number, source: number) {
  return lampBrightnessLayouts[layout].fractions.map((fraction, index) => {
    const voltage = fraction * source;
    const current = voltage / lampResistance;
    return { name: lampNames[index], voltage, current, power: voltage * current };
  });
}

const example: WorkedExample = {
  title: lampBrightnessExampleTitle,
  prompt: "18 V ideal kaynak ve 6 Ω özdeş K, L ve M lambaları önce Şekil I’de paralel. Şekil II’de K tek kolda kalıyor, L ve M aynı kolda seri bağlanıyor. Lambaların güçleri nasıl değişir?",
  strategy: "Önce her kolun uç gerilimini bul. Sonra tek bir lambaya düşen gerilimle P = V²/R hesapla.",
  steps: [
    { label: "Şekil I", expression: "Pₖ = Pₗ = Pₘ = 18²/6 = 54 W", explanation: "Üç lamba ayrı kollarda, aynı kaynak düğümleri arasında." },
    { label: "Şekil II’de kolun ve lambanın gerilimi", expression: "Vₖ = 18 V · Vₗ = Vₘ = 18/2 = 9 V", explanation: "İki kolun gerilimi eşit. L ve M aynı kolu ve bu kolun gerilimini eşit paylaşır." },
    { label: "Güçleri karşılaştır", expression: "Pₖ = 54 W · Pₗ = Pₘ = 9²/6 = 13,5 W", explanation: "K’nın gücü aynı. L ve M’de gerilim yarıya indiği için güç ilk değerin dörtte birine iner.", figureTitle: lampBrightnessExampleTitle },
  ],
  answer: "K’nın parlaklığı aynı kalır. L ile M eşit biçimde azalır ve modelde güçleri ilk değerin dörtte biri olur.",
  check: "Şekil II’de L ve M’den aynı 1,5 A geçer. İkisi için de I²R = 1,5² × 6 = 13,5 W.",
  pitfall: "Seri koldaki 18 V, L ve M’nin her birine ayrı ayrı düşmez.",
};

export const lampBrightnessSupplement = {
  title: lampBrightnessTitle,
  figureTitle: lampBrightnessTitle,
  paragraphs: [
    "Aynı tür lambaların parlaklığını sabit direnç modelinde harcanan güçle karşılaştır. P = VI = I²R = V²/R. Burada bütün lambalar 6 Ω ve kaynak ideal.",
    "K ile L paralelken M bu iki kolun birleştiği yoldadır. K ve L’nin eşit akımları birleşir ve M’den geçer. M’de akım iki kat, güç dört kat olur.",
    "Şekil I’den II’ye geçince K aynı iki düğüm arasında kalır. L ve M ortak bir kolun gerilimini paylaşır. Kaynak değerini değiştirdiğinde watt değerleri değişir, aynı bağlantıda güç oranları kalır.",
  ],
  summary: "K ve L paralel, M seri ise Pₘ = 4Pₖ = 4Pₗ. Üçü paralelden L ve M’nin seri olduğu düzene geçince K aynı, L ile M ilk güçlerinin dörtte biri.",
  table: {
    headers: ["Bağlantı · 18 V", "K gücü", "L gücü", "M gücü"],
    rows: lampBrightnessLayouts.map(({ name }, index) => [name, ...lampBrightness(index, 18).map(lamp => `${f(lamp.power)} W`)]),
  },
  examples: [example],
  appendSection: true as const,
};
