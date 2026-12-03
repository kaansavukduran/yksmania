import { observationBands } from "../engelmannObservation";
import { B, C, mk, R, T } from "./biologyFigures060Kit";
import type { Tone } from "./figureKit";

const colors: Tone[] = ["b", "c", "warn"];
const positions = [95, 266, 437];
const dots = [[-44, -42], [12, 42], [-16, -46], [0, -24], [18, -44], [40, -33], [-30, 37], [-26, -29], [35, 38]];

export const spectrumObservationFigure = mk({
  caption: "Bir bandı seç ve ipliksi algin çevresindeki dağılımı incele. Noktalar, bakterilerin seyrek ve yoğun olduğu bölgeleri temsilen gösterir.",
  alt: "Yatay bir alg ipliği mavi-mor, yeşil ve kırmızı olarak etiketlenmiş üç banttan geçer. Etrafındaki bakteri işaretleri yeşil bölgede seyrek, diğer iki bölgede daha sık yer alır.",
  steps: observationBands.map(({ label }) => label),
  h: 245,
  draw: (_value, step) => {
    const els = observationBands.flatMap((band, index) => {
      const [x, color] = [positions[index], colors[index]] as const;
      return [
        ...B(x, 42, band.label, { w: 145, bold: step === index, tone: color, fill: step === index ? color : undefined }),
        R(x - 77, 84, x + 77, 196, { tone: color, fill: color, dash: step !== index, bold: step === index }),
        ...dots.slice(0, band.count).map(([dx, dy]) => C(x + dx, 140 + dy, 4.5, { tone: "ink", fill: "ink" })),
      ];
    });
    els.push(R(24, 133, 508, 147, { tone: "ink", fill: "muted", bold: true }));
    els.push(T(266, 220, "İpliksi alg", "c", { bold: true }));
    return {
      els,
      readout: [step === 1
        ? "Yeşil bölgede toplanma seyrek. Bu düzenekte oksijen üretimi diğer iki bölgeye göre daha düşük görünür."
        : `${observationBands[step].label} bölgede toplanma belirgin. Bu düzenekte oksijen üretiminin görece yüksek olduğuna işaret eder.`],
    };
  },
});
