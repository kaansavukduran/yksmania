import { resonanceObservation, resonancePositionLabels } from "../resonanceObservation";
import { R, T, mk } from "./biologyFigures060Kit";
import type { Tone } from "./figureKit";

function horizontalBar(x: number, y: number, width: number, fraction: number, tone: Tone) {
  return [
    R(x, y, x + width, y + 24, { tone: "muted", fill: "muted" }),
    R(x, y, x + width * fraction, y + 24, { tone, fill: tone }),
  ];
}

export const resonanceObservationFigure = mk({
  h: 276,
  caption: "Seri devrede kaynağın etkin gerilimi sabit. Frekansı değiştir. Bobin ile sığacın etkisini önce birbirine, sonra aynı andaki akım büyüklüğüne göre oku.",
  alt: "Üstte bobin ve sığacın frekansa bağlı etkilerini karşılaştıran iki yatay çubuk. Altta devre akımının büyüklüğünü gösteren çubuk var. Denge ve ohmik kayıp metinle de açıklanır.",
  steps: ["Temel devre", "Ek ohmik direnç"],
  param: { label: "Frekans ayarı", min: 0, max: 2, step: 1, init: 0 },
  draw: (position, step) => {
    const extraLoss = step === 1;
    const result = resonanceObservation(position, extraLoss);
    const comparison = result.balanced ? "Bobin ve sığaç etkileri dengelenir."
      : result.inductiveEffect > result.capacitiveEffect ? "Bobinin etkisi ağır basar." : "Sığacın etkisi ağır basar.";
    return {
      els: [
        T(143, 65, "Bobin etkisi", "c", { bold: true }),
        T(390, 65, "Sığaç etkisi", "c", { bold: true }),
        ...horizontalBar(50, 94, 186, result.inductiveEffect / 2, "a"),
        ...horizontalBar(297, 94, 186, result.capacitiveEffect / 2, "b"),
        T(266, 200, "Göreli akım büyüklüğü", "c", { bold: true }),
        ...horizontalBar(72, 230, 388, result.relativeCurrent, "c"),
      ],
      readout: [
        `${resonancePositionLabels[position] ?? resonancePositionLabels[0]}. ${comparison}`,
        result.balanced ? "Bu seri devrede akım en büyük değerine ulaşır. Ohmik direnç akımı sınırlar."
          : "Toplam empedans, aynı devrenin rezonanstaki empedansından büyüktür.",
        extraLoss ? "Aynı frekansta ek ohmik direnç akımı küçültür." : "Temel devrede de ohmik direnç vardır.",
      ],
    };
  },
});
