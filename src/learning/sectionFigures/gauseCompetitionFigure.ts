import { gauseObservations } from "../gauseCompetitionEvidence";
import { C, L, PL, T, mk } from "./biologyFigures060Kit";
import type { Tone } from "./figureKit";

const modes = [
  { name: "Ayrı kültürler", series: [[1, "P. aurelia"], [2, "P. caudatum"]] },
  { name: "Karışık kültür", series: [[3, "P. aurelia"], [4, "P. caudatum"]] },
  { name: "P. caudatum’u karşılaştır", series: [[2, "Tek tür"], [4, "Karışık"]] },
] as const;

const x = (day: number) => 88 + day * 16;
const y = (count: number) => 315 - count * 0.34;

export const gauseCompetitionFigure = mk({
  caption: "Özgün kaynağın sayımları aynı ölçekli grafikte. Gün, kültür ve çizgiye bak. Düz çizgi ilk, kesikli çizgi ikinci seriyi gösterir.",
  alt: "Gün 0 ile 25 arasında seçilir. Y ekseni 0,5 santimetreküp örnek başına birey sayısıdır. İlk görünüş ayrı kültürleri, ikincisi karışık kültürü, üçüncüsü P. caudatum’un iki ortamdaki sayısını karşılaştırır.",
  h: 392,
  steps: modes.map(mode => mode.name),
  param: { label: "Gün", min: 0, max: 25, step: 1, init: 25, plain: true },
  draw: (day, step) => {
    const selected = gauseObservations.find(row => row[0] === day);
    const { series } = modes[step];
    const curves = series.flatMap(([column, label], index) => {
      const tone: Tone = index === 0 ? "b" : "warn";
      const dash = index === 1;
      const left = 44 + index * 250;
      return [
        L(left, 23, left + 38, 23, { tone, dash, bold: true }),
        T(left + 43, 23, label, "e", { tone, bold: true }),
        PL(gauseObservations.map(row => [x(row[0]), y(row[column])]), { tone, dash, open: true, bold: true }),
        ...(selected ? [C(x(day), y(selected[column]), 6, { tone, fill: tone, bold: true })] : []),
      ];
    });
    return {
      els: [
        T(88, 62, "Birey / 0,5 cm³", "e", { bold: true }),
        ...[0, 200, 400, 600].flatMap(count => [
          L(x(0), y(count), x(25), y(count), { tone: "muted", thin: true }),
          T(x(0) - 6, y(count), String(count), "w"),
        ]),
        L(x(0), 88, x(0), y(0), { bold: true }),
        L(x(0), y(0), x(25), y(0), { bold: true }),
        ...[0, 5, 10, 15, 20, 25].map(day => T(x(day), 342, String(day))),
        T(288, 375, "Gün", "c", { bold: true }),
        L(x(day), 85, x(day), y(0), { tone: "muted", dash: true }),
        ...curves,
      ],
      readout: [
        selected
          ? `Gün ${day} · ${series.map(([column, label]) => `${label}: ${selected[column]}`).join(" · ")} birey / 0,5 cm³.`
          : `Gün ${day} · Özgün tabloda bu gün için ölçüm verilmemiştir.`,
      ],
    };
  },
});
