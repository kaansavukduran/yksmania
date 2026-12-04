import { sailForceState, sailPressureExampleTitle, sailPressureTitle } from "../mebiSailPressure";
import { A, C, L, PL, S, T, mk } from "./biologyFigures060Kit";
import { fmt, type El } from "./figureKit";

const forwardSign = (value: number) => value === 0 ? "Hız değişmez." : value > 0 ? "Tekne ileri hızlanır." : "İleri giden tekne yavaşlar.";
const sailPressureFigure = mk({
  caption: "Sabit yönlü yelken kuvveti için basitleştirilmiş üstten görünüm. Üç ok aynı kuvvet ölçeğinde, ileri yön yukarı. Kaldırma ve ağırlık yatay modelde çizilmez.",
  alt: "Yelkenli tekne üstten görülür. Sağ üstü gösteren yelken kuvveti yanında iki su kuvveti, sola doğru yanal denge ve aşağı doğru sürükleme. Alt bölümde ileri doğrultudaki toplam ayrı görünür.",
  h: 433,
  param: { label: "Yelkenin iki yüzü arasındaki basınç farkı", min: 0, max: 80, step: 10, init: 50, unit: " Pa" },
  draw: (pressureDifferencePa) => {
    const { sailForceN, sailForwardN, sailSideN, dragN, netForwardN } = sailForceState(pressureDifferencePa);
    const originX = 360;
    const originY = 159;
    const scale = 1.7;
    const sailTipX = originX + sailSideN * scale;
    const sailTipY = originY - sailForwardN * scale;
    const els: El[] = [
      S([[198, 81], [166, 142], [164, 223], [171, 252], [225, 252], [232, 223], [230, 142]], { tone: "b", fill: "b", bold: true }),
      L(198, 102, 198, 230, { tone: "muted", dash: true }),
      PL([[194, 132], [214, 206], [172, 200]], { tone: "a", fill: "a", bold: true }),
      T(198, 276, "Tekne ve yelken", "c", { bold: true }),
      A(79, 177, 79, 107, "ink"),
      T(79, 75, "İleri", "c", { bold: true }),
      T(382, 38, "Yelken kuvveti", "c", { tone: "a", bold: true }),
      C(originX, originY, 3, { tone: "ink", fill: "ink" }),
      A(originX, originY, originX, originY + dragN * scale, "warn"),
      T(375, 224, "Sürükleme", "c", { tone: "warn" }),
      T(388, 265, "Yanal su kuvveti", "c", { tone: "b" }),
      L(37, 299, 491, 299, { tone: "muted", thin: true }),
      T(122, 335, "İleri bileşen", "c", { tone: "a", bold: true }),
      T(267, 335, "Sürükleme", "c", { tone: "warn", bold: true }),
      T(410, 335, "Net ileri", "c", { tone: "ink", bold: true }),
      T(122, 378, `${fmt(sailForwardN)} N`, "c"),
      T(267, 378, `−${dragN} N`, "c"),
      T(410, 378, `${fmt(netForwardN)} N`, "c", { bold: true }),
    ];
    if (sailForceN > 0) {
      els.push(
        A(originX, originY, sailTipX, sailTipY, "a", { bold: true }),
        L(sailTipX, sailTipY, sailTipX, originY, { tone: "muted", dash: true }),
        L(sailTipX, sailTipY, originX, sailTipY, { tone: "muted", dash: true }),
        A(originX, originY, originX - sailSideN * scale, originY, "b", { bold: true }),
      );
    }
    return {
      els,
      readout: [
        `Yelken ${fmt(sailForceN)} N. İleri bileşen ${fmt(sailForwardN)} N. Enine bileşen ${fmt(sailSideN)} N, su ters yönde aynı büyüklükte.`,
        `Sürükleme ${dragN} N, ileri yönde net kuvvet ${fmt(netForwardN)} N. ${forwardSign(netForwardN)}`,
      ],
    };
  },
});

export const mebiSailPressureFigures = {
  [sailPressureTitle]: sailPressureFigure,
  [sailPressureExampleTitle]: { ...sailPressureFigure, param: undefined, draw: () => sailPressureFigure.draw(50, 0) },
};
