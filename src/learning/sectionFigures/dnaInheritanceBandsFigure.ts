import { bandModels, inheritanceBands } from "../dnaInheritanceBands";
import { L, R, T, mk } from "./biologyFigures060Kit";

const label = (fraction: number) => fraction === 1 ? "Ağır" : fraction === 0 ? "Hafif" : fraction === 0.5 ? "Ara" : "Hafife yakın ara";
const percent = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 2, style: "percent" });
const y = (heavyFraction: number) => 88 + heavyFraction * 224;

export const dnaInheritanceBandsFigure = mk({
  caption: "Üç eşlenme varsayımının nitel bant modeli. Üstte hafif, altta ağır DNA. Bant kalınlığı göreli molekül payını gösterir.",
  alt: "Tüp çiziminde hafif üstte, ağır altta, orta yoğunluk arada. Seçilen model ve kuşakta bir ya da iki bant çizilir. Her bandın göreli kalınlığı DNA moleküllerinin payına göre artar.",
  h: 380,
  steps: [...bandModels],
  param: { label: "Kuşak", min: 0, max: 3, step: 1, init: 1, plain: true },
  draw: (value, step) => {
    const generation = Math.round(value);
    const bands = inheritanceBands(step, generation);
    return {
      els: [
        T(285, 32, `${generation}. kuşak`, "c", { bold: true }),
        R(181, 55, 363, 350, { tone: "muted" }),
        ...[0, 0.5, 1].flatMap(fraction => [
          T(123, y(fraction), label(fraction), "c", { bold: true }),
          L(158, y(fraction), 181, y(fraction), { tone: "muted", dash: true }),
        ]),
        ...bands.flatMap(band => {
          const middle = y(band.heavyShare);
          const half = 14 * band.moleculeShare;
          return [
            R(192, middle - half, 352, middle + half, { tone: "c", fill: "c" }),
            T(421, middle, percent.format(band.moleculeShare), "c", { bold: true }),
          ];
        }),
      ],
      readout: bands.map(band => `${label(band.heavyShare)} bant · Molekül payı ${percent.format(band.moleculeShare)}.`),
    };
  },
});
