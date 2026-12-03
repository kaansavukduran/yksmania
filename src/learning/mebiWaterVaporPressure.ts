import type { GuideSection, WorkedExample } from "./guides/types";

export const waterVaporPressureTitle = "Gerçek tabloyu oran ezberine tercih et";

// MEBİ TYT Kimya Konu Özetleri, fiziksel 50, basılı 48. sayfa.
export const waterVapourTable = [
  { temperature: 0, pressure: 4.6 },
  { temperature: 10, pressure: 9.2 },
  { temperature: 25, pressure: 23.8 },
  { temperature: 50, pressure: 92.5 },
  { temperature: 70, pressure: 233.7 },
  { temperature: 100, pressure: 760 },
] as const;
export const mebiWaterVaporPressure = waterVapourTable.map(({ temperature, pressure }) => [temperature, pressure] as const);

const pressureText = new Intl.NumberFormat("tr-TR", {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

export const waterVaporPressureTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Sıcaklık (°C)", "Denge buhar basıncı (mmHg)"],
  rows: waterVapourTable.map(({ temperature, pressure }) => [
    String(temperature),
    pressureText.format(pressure),
  ]),
};

export const waterVaporPressureExample: WorkedExample = {
  title: "İki eş sıcaklık aralığında basınç ne kadar artar?",
  prompt: "Saf suyu önce 0 °C’den 25 °C’ye, sonra 25 °C’den 50 °C’ye götür. İki adımda da dengeye ulaşsın. Denge buhar basıncı artışları eşit mi?",
  strategy: "Eş sıcaklık aralıklarında tablodan basınç farklarını çıkar.",
  steps: [
    { label: "İlk aralık", explanation: "23,8 − 4,6 = 19,2 mmHg." },
    { label: "İkinci aralık", explanation: "92,5 − 23,8 = 68,7 mmHg.", figureTitle: waterVaporPressureTitle },
  ],
  answer: "Hayır. Eşit 25 °C artışlarda basınç artışları 19,2 ve 68,7 mmHg’dir.",
  check: "50 °C satırı, 0 °C satırından 87,9 mmHg daha yüksektir. İki farkın toplamı da 87,9 mmHg eder.",
  pitfall: "Eşit sıcaklık artışlarının eşit basınç artışı vereceğini varsaymak.",
};
