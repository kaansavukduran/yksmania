import { germinationExamples } from "../germinationObservation";
import { C, L, PL, R, S, T, lead, mk } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

const soilY = 146;
const seedX = 145;

export const germinationComparisonFigure = mk({
  caption: "Fasulye, mısır ve bezelye fidelerinde sürgün yukarı büyür. Çeneğin toprak çizgisine göre konumu örneğe bağlıdır.",
  alt: "Yatay çizgi toprağın yüzeyi. Yeşil sürgün yukarıda ve kök aşağıda. Fasulyede çenekler çizginin üstünde, mısır ve bezelyede çizginin altında.",
  h: 286,
  steps: germinationExamples.map(entry => entry.name),
  draw: (_value, index) => {
    const entry = germinationExamples[index];
    const storeY = entry.aboveSoil ? 92 : 181;
    const rootStart = Math.max(storeY, soilY + 18);
    const shoot: [number, number][] = entry.aboveSoil
      ? [[seedX - 7, rootStart], [seedX - 19, 131], [seedX - 9, 106], [seedX + 7, 86], [seedX + 12, 55]]
      : [[seedX - 7, rootStart], [seedX, storeY - 8], [seedX + 10, 122], [seedX + 12, 55]];
    const seed = index === 1
      ? [
        S([[seedX - 16, storeY - 20], [seedX + 12, storeY - 19], [seedX + 23, storeY + 8], [seedX + 6, storeY + 22], [seedX - 15, storeY + 14]], { tone: "warn", fill: "warn", bold: true }),
        S([[seedX - 11, storeY - 4], [seedX - 3, storeY - 9], [seedX + 4, storeY + 3], [seedX - 6, storeY + 12]], { tone: "c", fill: "c", bold: true }),
      ]
      : [
        C(seedX - 8, storeY, 12, { tone: "warn", fill: "warn", bold: true }),
        C(seedX + 9, storeY + 2, 12, { tone: "warn", fill: "warn", bold: true }),
      ];
    const leaves = index === 1
      ? [S([[seedX + 8, 82], [seedX + 34, 39], [seedX + 60, 31], [seedX + 32, 64]], { tone: "a", fill: "a" })]
      : [
        S([[seedX + 12, 57], [seedX - 25, 53], [seedX - 33, 30], [seedX - 6, 35]], { tone: "a", fill: "a" }),
        S([[seedX + 12, 56], [seedX + 31, 28], [seedX + 59, 33], [seedX + 48, 51]], { tone: "a", fill: "a" }),
      ];
    const els: El[] = [
      R(33, soilY, 277, 262, { tone: "muted", fill: "warn" }),
      L(33, soilY, 277, soilY, { tone: "muted", bold: true }),
      T(299, soilY - 2, "Toprak yüzeyi", "e", { tone: "muted" }),
      PL([[seedX - 7, rootStart], [seedX - 9, 210], [seedX - 18, 236], [seedX - 28, 251]], { open: true, tone: "b", bold: true }),
      L(seedX - 12, 221, seedX + 10, 238, { tone: "b" }),
      PL(shoot, { open: true, tone: "a", bold: true }),
      ...leaves,
      ...seed,
      ...lead(seedX + 19, 57, 310, 46, "Sürgün", "a", true),
      ...lead(seedX + 13, storeY, 310, storeY, entry.storage, "warn", true),
      ...(index === 1 ? lead(seedX - 3, storeY + 3, 310, 204, "Tek çenek", "c") : []),
      ...lead(seedX - 15, 226, 307, 229, "Kök", "b"),
    ];
    return { els, readout: [entry.detail] };
  },
});
