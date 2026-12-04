import { distributionCases, habitatArea, inSample, populationSample, sampleArea } from "../populationDistributionEvidence";
import { C, L, R, T, mk } from "./biologyFigures060Kit";

const density = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 4 });
const position = (metre: number, origin: number) => origin + metre * 39;

export const populationDistributionFigure = mk({
  caption: "Örnek popülasyon haritası. Her nokta bir bireydir. Çizgiler eşit büyüklükte dört örnekleme karesini ayırır.",
  alt: "8 metreye 8 metre alan dört eşit kareye bölünmüştür. 1 ve 2 üstte, 3 ve 4 alttadır. Noktalar bireylerin konumudur. Seçilen karenin sayısı ve yoğunluğu metinde yazılıdır.",
  h: 466,
  param: { label: "Örnekleme karesi", min: 1, max: 4, step: 1, init: 1, plain: true },
  steps: distributionCases.map(example => example.name),
  draw: (sample, step) => {
    const example = distributionCases[step];
    const selected = Math.max(1, Math.min(4, Math.round(sample)));
    const { count, localDensity, totalDensity } = populationSample(step, selected);
    const left = (selected - 1) % 2 * 4;
    const top = Math.floor((selected - 1) / 2) * 4;
    const x = (metre: number) => position(metre, 110);
    const y = (metre: number) => position(metre, 50);
    return {
      els: [
        R(x(left), y(top), x(left + 4), y(top + 4), { tone: "a", fill: "a" }),
        R(x(0), y(0), x(8), y(8), { tone: "ink" }),
        L(x(4), y(0), x(4), y(8), { tone: "muted", dash: true }),
        L(x(0), y(4), x(8), y(4), { tone: "muted", dash: true }),
        T(266, 24, "8 m", "c", { bold: true }),
        T(63, 206, "8 m", "c", { bold: true }),
        ...example.points.map(([px, py]) => C(x(px), y(py), 6, { tone: "ink", fill: inSample(px, py, selected) ? "a" : "ink" })),
        T(266, 406, `Kare ${selected} · ${count} birey / ${sampleArea} m²`, "c", { bold: true }),
        T(266, 445, `Tüm alan · ${example.points.length} birey / ${habitatArea} m²`, "c"),
      ],
      readout: [example.detail, `Yerel yoğunluk ${density.format(localDensity)} birey/m². Tüm alanın yoğunluğu ${density.format(totalDensity)} birey/m².`],
    };
  },
});
