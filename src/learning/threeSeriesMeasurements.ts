import type { WorkedExample } from "./guides/types";
import { formatOhmMeasurement } from "./ohmFixedResistance";

export const threeSeriesTitle = "Üç seri direncin üzerindeki gerilimi ölç";
export const threeSeriesExampleTitle = "Üç voltmetrenin toplamı neden 24 V?";
export const threeSeriesSourceVoltage = 24;

export function threeSeriesMeasurements(thirdResistance: number) {
  const resistances = [2, 3, thirdResistance] as const;
  const equivalent = resistances[0] + resistances[1] + resistances[2];
  const current = threeSeriesSourceVoltage / equivalent;
  const voltages = resistances.map(resistance => resistance * current);
  return { resistances, equivalent, current, voltages, sourceVoltage: threeSeriesSourceVoltage };
}

const numbers = threeSeriesMeasurements(7);
const example: WorkedExample = {
  title: threeSeriesExampleTitle,
  prompt: "2 Ω, 3 Ω ve 7 Ω dirençler 24 V’luk ideal kaynağa seri bağlanıyor. Üç voltmetre ayrı ayrı ne ölçer?",
  strategy: "Önce devrenin toplam direncini kullanarak ortak akımı bul. Sonra aynı akımı her direnç için ayrı kullan.",
  steps: [
    { label: "Ortak akımı bul", expression: `I = 24 / (2 + 3 + 7) = ${numbers.current} A`, explanation: "Tek akım yolu olduğundan aynı akım her dirençten geçer." },
    { label: "Üç gerilimi ölç", expression: "V₁ = 4 V · V₂ = 6 V · V₃ = 14 V", explanation: "Her ideal voltmetre yalnız kendi direncinin uçları arasındaki farkı ölçer.", figureTitle: threeSeriesExampleTitle },
    { label: "Toplamı kontrol et", expression: "4 + 6 + 14 = 24 V", explanation: "Kaynağın gerilimi üç ayrı gerilim düşümüne bölünür." },
  ],
  answer: "Voltmetreler sırasıyla 4, 6 ve 14 V gösterir.",
  check: "Eşdeğer direnç 12 Ω. Aynı kaynağa tek başına bağlanınca 2 A çeker.",
  pitfall: "Üç direnç var diye her birinin aynı gerilimi alacağını düşünmek.",
};

export const threeSeriesSupplement = {
  title: threeSeriesTitle,
  figureTitle: threeSeriesTitle,
  paragraphs: [
    "Üç direnç tek akım yolu üzerinde art arda bağlı. Aynı yük akışı her birinden geçer. Dirençlerin eşdeğeri toplamlarıdır.",
    "Her ideal voltmetre bir direncin iki ucuna bağlanır. Ortak akım sabitken daha büyük direnç, daha büyük bir gerilim düşümü alır. Dirençlerden birini değiştirince kaynak akımı ve üç düşüm de yeniden hesaplanır.",
    "Üç direnci tek eşdeğer dirençle değiştirince kaynak aynı akımı verir. Kaynak gerilimi artık tek eşdeğer direnç üzerinde görünür.",
  ],
  summary: "I ortaktır, V₁ + V₂ + V₃ kaynak gerilimidir. Her Vᵢ kendi direnci ile ortak akımın çarpımıdır.",
  table: {
    headers: ["Direnç", "Değer", "Ortak akım", "Ölçülen gerilim"],
    rows: numbers.resistances.map((resistance, index) => [
      `R${"₁₂₃"[index]}`, `${resistance} Ω`, `${formatOhmMeasurement(numbers.current)} A`, `${formatOhmMeasurement(numbers.voltages[index])} V`,
    ]),
  },
  examples: [example],
  appendSection: true as const,
};
