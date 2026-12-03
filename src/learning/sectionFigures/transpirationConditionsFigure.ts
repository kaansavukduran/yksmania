import { conditionAt, transpirationCases } from "../transpirationConditions";
import { A, C, L, PL, T, mk } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

export const transpirationConditionsFigure = mk({
  caption: "Terleme modeli yedi çevre koşulunu göreli eğrilerle gösterir. İşaret, seçilen basamağın modeldeki yeridir.",
  alt: "Dikey eksen göreli terleme hızı, yatay eksen seçilen çevre etkeni. Yedi durumda farklı bir eğri görülür. Yatay eksendeki beş göreli düzeyden biri işaretlenir.",
  h: 385,
  steps: transpirationCases.map(({ axis }) => axis),
  param: { label: "Koşul basamağı", min: 1, max: 5, step: 1, init: 3 },
  draw: (value, step) => {
    const model = transpirationCases[step];
    const yBase = 274;
    const xLeft = 73;
    const points = model.levels.map((height, index): [number, number] => [
      xLeft + 20 + index * 99,
      yBase - 209 * height,
    ]);
    const selected = Math.round(value) - 1;
    const [x, y] = points[selected];
    const els: El[] = [
      A(xLeft, yBase, xLeft, 43, "muted", { bold: true }),
      A(xLeft, yBase, 509, yBase, "muted", { bold: true }),
      T(89, 28, "Göreli terleme hızı", "e", { bold: true }),
      T(xLeft + 20, 304, "Çok düşük", "e"),
      T(485, 304, "Çok yüksek", "w"),
      T(292, 356, model.axis, "c", { bold: true }),
      L(x, y, x, yBase, { tone: "warn", dash: true }),
      PL(points, { tone: "b", bold: true, open: true }),
      C(x, y, 7, { tone: "warn", fill: "warn", bold: true }),
    ];
    const height = model.levels[selected];
    const rate = height >= 0.66 ? "yüksek" : height >= 0.33 ? "orta" : "düşük";
    return {
      els,
      readout: [
        `${model.axis}. Seçilen düzey: ${conditionAt(selected + 1).toLocaleLowerCase("tr-TR")}. Bu senaryoda göreli terleme: ${rate}.`,
        model.condition,
        model.relation,
      ],
    };
  },
});
