import { ageGroups, agePyramids, youthShare } from "../populationAgeEvidence";
import { L, R, T, mk } from "./biologyFigures060Kit";

const left = 224;
const right = 308;
const scale = 1.1;
const ticks = [0, 80, 160];

export const populationAgeFigure = mk({
  caption: "Üç varsayımsal nüfusun yaş piramitleri. Her model 1.000 kişi ve her iki tarafta aynı 0–160 kişi ölçeği kullanılır.",
  alt: "Yaş grupları ortada, erkek nüfusu sola ve kadın nüfusu sağa uzanır. Gençler en alttadır. Üç görünümde 0–14 yaş satırı geniş, dengeli ve dar olur. Çubuk sayıları figürün açıklamasında okunur.",
  h: 430,
  steps: agePyramids.map(model => model.name),
  draw: (_value, step) => {
    const model = agePyramids[step];
    const { youth, percent } = youthShare(step);
    return {
      els: [
        T(130, 33, "Erkek", "c", { tone: "c", bold: true }),
        T(266, 33, "Yaş", "c", { bold: true }),
        T(401, 33, "Kadın", "c", { tone: "a", bold: true }),
        ...ticks.flatMap(n => [
          L(left - n * scale, 63, left - n * scale, 351, { tone: "muted", thin: true }),
          L(right + n * scale, 63, right + n * scale, 351, { tone: "muted", thin: true }),
          T(left - n * scale, 375, String(n), "c"),
          T(right + n * scale, 375, String(n), "c"),
        ]),
        ...model.counts.flatMap(([men, women], index) => {
          const y = 322 - index * 47;
          return [
            R(left - men * scale, y - 15, left, y + 15, { tone: "c", fill: "c" }),
            T(266, y, ageGroups[index], "c", { bold: index === 0 }),
            R(right, y - 15, right + women * scale, y + 15, { tone: "a", fill: "a" }),
          ];
        }),
        T(266, 407, "Kişi sayısı", "c"),
      ],
      readout: [model.note, `0–14 yaş: ${youth} kişi, %${percent.toLocaleString("tr-TR")}.`, ...model.counts.map(([men, women], index) => `${ageGroups[index]} yaş: erkek ${men}, kadın ${women}.`)],
    };
  },
});
