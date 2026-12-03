import type { GuideSection, WorkedExample } from "./guides/types";

export const waterHardnessTitle = "Sertlik ile güvenliği birbirine karıştırma";

export const hardnessBands = [
  { name: "Yumuşak", max: 60, shown: "0–60" },
  { name: "Orta sert", max: 120, shown: "61–120" },
  { name: "Sert", max: 180, shown: "121–180" },
  { name: "Çok sert", max: null, shown: "180’in üzeri" },
] as const;

export function hardnessBand(equivalent: number) {
  return hardnessBands.find(({ max }) => max !== null && equivalent <= max) ?? hardnessBands[3];
}

export const waterHardnessTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["CaCO₃ eşdeğeri (mg/L)", "USGS sınıfı"],
  rows: hardnessBands.map(({ shown, name }) => [shown, name]),
};

export const waterHardnessExample: WorkedExample = {
  title: "Aynı sınıfta iki farklı sertlik olabilir mi?",
  prompt: "A suyunun sertliği CaCO₃ eşdeğeri 80 mg/L, B suyununki 120 mg/L. İki sayıyı USGS tablosuna yerleştir. Hangi örnek daha sert ve sınıfları aynı mı?",
  strategy: "Önce sayıların büyüklüğünü karşılaştır. Sonra ikisini de aynı sınıflandırma ölçeğinde oku.",
  steps: [
    { label: "Sertlik büyüklüğü", explanation: "120 mg/L, 80 mg/L’den daha büyük. Bu nedenle B’nin ölçülen sertliği daha yüksek." },
    { label: "Aralık", explanation: "80 de 120 de 61–120 mg/L aralığında. İkisi de orta sert sınıfta.", figureTitle: waterHardnessTitle },
  ],
  answer: "B’nin sertliği daha büyük. Her ikisi de orta sert sınıfta.",
  check: "120 mg/L aralığın üst kenarı. Örnek 121 mg/L olsaydı bir sonraki sınıfta olurdu.",
  pitfall: "Aynı sınıftaki iki ölçümün sayısal olarak eşit olduğunu düşünmek.",
};
