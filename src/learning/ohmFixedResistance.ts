import type { WorkedExample } from "./guides/types";
import { meterResistanceOhms, sourceOhmPoints } from "./mebiOhmReadings";

export const ohmFixedResistanceTitle = "Dört ölçüm, tek direnç";
export const ohmFixedResistanceExampleTitle = "Grafikte dört nokta neden üst üste sıralanır?";

const trNumber = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 2 });

export function fixedResistanceReading(ordinal: number) {
  const point = sourceOhmPoints[ordinal - 1];
  const { voltage, current } = point;
  return { voltage, current, resistance: voltage / current };
}

export function formatOhmMeasurement(quantity: number) {
  return trNumber.format(quantity);
}

const example: WorkedExample = {
  title: ohmFixedResistanceExampleTitle,
  prompt: "Bir direnç üzerinde 2 V ve 0,5 A, daha sonra 8 V ve 2 A ölçülüyor. Bu noktaların yatay ekseni direnç olan grafikte x değerleri nedir?",
  strategy: "Her ölçümün V/I oranını ayrı bul. Grafiğe yatay değer olarak bu oranı yerleştir.",
  steps: [
    { label: "İlk ölçümü yerleştir", expression: "2 V ÷ 0,5 A = 4 Ω", explanation: "Gerilim 2 V olsa da yatay değer 4 Ω’dur." },
    { label: "Son ölçümü yerleştir", expression: "8 V ÷ 2 A = 4 Ω", explanation: "Son nokta da aynı yatay konumda bulunur.", figureTitle: ohmFixedResistanceExampleTitle },
  ],
  answer: "Her iki ölçüm de yatayda R = 4 Ω noktasındadır.",
  check: "Düşeyde gerilim ya da akım okunabilir. Her iki çizimde de aynı R = 4 Ω doğrultusu korunur.",
  pitfall: "Sabit dirençte yapılan ölçümlerden direncin değişime neden olduğu sonucunu çıkarmak.",
};

export const ohmFixedResistanceSupplement = {
  title: ohmFixedResistanceTitle,
  figureTitle: ohmFixedResistanceTitle,
  paragraphs: [
    "Aynı ohmik direnci ve sıcaklığı koruyup kaynağın gerilimini değiştirdiğinde akım da değişir. 2, 4, 6 ve 8 V için sırasıyla 0,5, 1, 1,5 ve 2 A ölçülür. Her durumda V/I = 4 Ω.",
    "Yatay eksene R yazınca bütün ölçümler 4 Ω hizasına gelir. Düşey eksende gerilim veya akım seçebilirsin. Dikey sıralanma, ölçümlerin aynı dirençte yapıldığını gösterir.",
    "Bir başka deneyde akımı sabit tutup direnci değiştirirsen V = IR nedeniyle gerilim dirençle artar. Gerilim sabit tutulursa I = V/R nedeniyle akım dirençle azalır. Önce deneyde sabit tutulan niceliği belirle.",
  ],
  summary: "V ve I değişebilirken V/I aynı kaldığında R sabittir. Yatay R ekseninde ölçümlerin hepsi aynı hizaya gelir.",
  table: {
    headers: ["Ölçüm", "Gerilim", "Akım", "V/I"],
    rows: sourceOhmPoints.map(({ current, voltage }, index) => [
      String(index + 1), `${voltage} V`, `${formatOhmMeasurement(current)} A`, `${meterResistanceOhms} Ω`,
    ]),
  },
  appendSection: true as const,
  examples: [example],
};
