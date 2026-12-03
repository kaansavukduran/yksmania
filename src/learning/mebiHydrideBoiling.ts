import type { GuideSection, WorkedExample } from "./guides/types";

export const hydrideBoilingTitle = "Üç grupta kaynama eğilimini karşılaştır";
export const hydridePeriods = [2, 3, 4, 5] as const;
export const hydrideSeries = [
  { group: 15, points: [["NH₃", -33], ["PH₃", -88], ["AsH₃", -63], ["SbH₃", -17]] },
  { group: 16, points: [["H₂O", 100], ["H₂S", -60], ["H₂Se", -41], ["H₂Te", -2]] },
  { group: 17, points: [["HF", 20], ["HCl", -85], ["HBr", -67], ["HI", -35]] },
] as const;

export const hydrideTemperature = (temperature: number) => String(temperature).replace("-", "−");
const table: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Periyot", ...hydrideSeries.map(({ group }) => `${group}. grup`)],
  rows: hydridePeriods.map((period, index) => [String(period), ...hydrideSeries.map(({ points }) => {
    const [formula, temperature] = points[index];
    return `${formula} · ${hydrideTemperature(temperature)} °C`;
  })]),
};

const worked: WorkedExample = {
  title: "İlk nokta bütün grubun en üstünde olmak zorunda mı?",
  prompt: "NH₃ yaklaşık −33 °C, PH₃ −88 °C ve SbH₃ −17 °C’de kaynar. NH₃, PH₃ ve SbH₃’e göre grafiğin neresindedir?",
  strategy: "Önce sıcaklıkları sayı doğrusunda karşılaştır. Sonra aynı grubun ağır üyeleri arasındaki eğilimle NH₃’ün konumunu açıkla.",
  steps: [
    { label: "Sıcaklıkları sırala", expression: "−88 °C < −33 °C < −17 °C", explanation: "Sıfıra en yakın olan −17, bu üç sıcaklığın en büyüğüdür." },
    { label: "Aynı grupta eğilimi incele", explanation: "3–5. periyotlarda PH₃’ten AsH₃’e ve SbH₃’e doğru sıcaklık yükselir. NH₃, kendisinden hemen sonraki daha ağır PH₃’ün üzerinde kalır. Amonyak molekülleri arasındaki hidrojen bağı bu sapmaya katkı verir.", figureTitle: hydrideBoilingTitle },
  ],
  answer: "NH₃, PH₃’ten daha yüksek ve SbH₃’ten daha düşük sıcaklıkta kaynar.",
  check: "−33 ile −88 arasındaki fark yaklaşık 55 °C’dir. −17 ise −33’ten yaklaşık 16 °C büyüktür.",
  pitfall: "Hidrojen bağı kuran molekülü her koşulda grubun en yüksek kaynama sıcaklığına yerleştirmek.",
};

export const hydrideBoilingSupplement = {
  title: hydrideBoilingTitle,
  figureTitle: hydrideBoilingTitle,
  paragraphs: [
    "Yatay eksen, H dışındaki elementin bulunduğu periyottur. Dikey eksen, saf maddenin yaklaşık normal kaynama sıcaklığını °C ile verir. Her çizgi aynı gruptan dört bileşiği birleştirir. İşaretlenmiş noktalar tablodaki 12 ölçüm değerinin yuvarlatılmış karşılığıdır.",
    "15, 16 ve 17. gruplarda önce 3–5. periyotların kendi içindeki yükselişi izle. Daha büyük, daha kolay kutuplanan elektron bulutlarında London etkisi artar. İkinci periyottaki NH₃, H₂O ve HF’nin konumu beklenen basit eğilimden sapar. Moleküller arası hidrojen bağı bu sapmaya katkı verir. NH₃ yine de SbH₃’ten daha düşük sıcaklıkta kaynar.",
  ],
  summary: "Aynı basınçta her çizgi bir grubu gösterir. Önce 3–5. periyotları oku. İkinci periyottaki NH₃, H₂O ve HF’nin sapmasını hidrojen bağıyla birlikte düşün.",
  appendSection: true as const,
  table,
  examples: [worked],
};
