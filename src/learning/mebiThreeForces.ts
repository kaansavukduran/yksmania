import type { WorkedExample } from "./guides/types";
import { newtonTimeAt } from "./newtonTimeComparison";

export const threeForcesTitle = "Aynı kütleye üç farklı net kuvvet";
export const forceSlopeTitle = "Net kuvvet grafiğinin eğimi kütle";
export const forceSlopeSolutionTitle = "Aynı doğrudan kütleyi oku";
export const forceMultipliers = [1, 2, 3] as const;
export const forceComparisons = [2, 4, 6] as const;
export const forceModelTime = { label: "Geçen süre", min: 0, max: 2, step: .25, init: 1, unit: " s" };

export function threeForcesAt(index: number, time: number) {
  return newtonTimeAt(forceComparisons[index], time);
}

const example: WorkedExample = {
  title: "Kuvvet ve ivme verildiğinde kütleyi grafikten bul",
  prompt: "Kuvvet-ivme grafiği (0 m/s², 0 N), (1 m/s², 2 N), (2 m/s², 4 N) ve (3 m/s², 6 N) noktalarından geçiyor. Cismin kütlesi nedir?",
  strategy: "Yatay ve düşey eksenleri oku. Burada düşey değişim kuvvet, yatay değişim ivme.",
  steps: [
    { label: "Eksenlerin farkını al", expression: "ΔF = 6 − 2 = 4 N, Δa = 3 − 1 = 2 m/s²", explanation: "İki farklı noktayı seç. Ölçeklerin birimini ayrı ayrı yaz.", figureTitle: forceSlopeSolutionTitle },
    { label: "Eğimi hesapla", expression: "m = ΔF / Δa = 4 N ÷ 2 m/s² = 2 kg", explanation: "N bölü m/s², kilogram verir. Bu doğru aynı kütleyle çizildi." },
  ],
  answer: "Kütle 2 kg.",
  check: "2 kg × 3 m/s² = 6 N. Seçilen başka iki noktada da eğim 2 kg çıkar.",
  pitfall: "Eksen sırası değiştiği hâlde eğimi yine kütle sanmak. a–F grafiğinin eğimi 1/m olur.",
};

export const threeForcesSupplements = [
  {
    title: threeForcesTitle,
    figureTitle: threeForcesTitle,
    paragraphs: [
      "Aynı 2 kg kutuyu üç eş düzenekte durgunluktan bırak. Sürtünmesiz yatay yüzeylerde net yatay kuvvetler 2 N, 4 N ve 6 N. İvmeler sırasıyla 1, 2 ve 3 m/s².",
      "Üç kutunun başlangıcı ve geçen süre ortak. t = 2 s’de yer değiştirmeler 2, 4 ve 6 m. Kuvvet büyüdükçe ivme ve aynı sürede kazanılan hız büyür.",
    ],
    summary: "Aynı kütlede kuvvet ve ivme birlikte orantılı değişir. Durgun başlangıç ve aynı süre için yer değiştirme de aynı oranda değişir.",
    appendSection: true as const,
  },
  {
    title: forceSlopeTitle,
    figureTitle: forceSlopeTitle,
    paragraphs: [
      "Yatayda ivme, düşeyde net kuvvet varsa F = ma, orijinden geçen doğru verir. Noktalar arasındaki düşey farkı yatay farka bölünce eğim, yani kütle bulunur.",
      "Eksenlerin yeri ters çevrilirse oran da ters çevrilir. a–F grafiğinde eğim 1/m’dir.",
    ],
    summary: "F–a grafiğinde ΔF/Δa = m. a–F grafiğinde Δa/ΔF = 1/m.",
    examples: [example],
    appendSection: true as const,
  },
];
