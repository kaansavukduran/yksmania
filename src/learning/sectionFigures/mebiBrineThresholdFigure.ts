import { brineThresholds } from "../mebiWaterComparisons";
import { ball, poly, seg, txt, v, vec, type FigureDef } from "./figureKit";
import { pad } from "./physicsFigures058Kit";

export const mebiBrineThresholdFigure: FigureDef = {
  caption: "Isıtma ve soğutmayı seç. 1 atm’de tuzlu suyun ilk hâl değişimi eşiğini saf suyla kıyasla. Zaman ve aradaki sıcaklık farkı şematiktir.",
  alt: "Sıcaklık–zaman çiziminde saf suyun kaynama eşiği 100 °C, donma eşiği 0 °C. Tuzlu su ilk kaynamaya daha yukarıda, donmaya daha aşağıda başlar.",
  steps: brineThresholds.map(({ label }) => label),
  draw: (_value, step) => {
    const { phase, reference, comparison, saltNote } = brineThresholds[step];
    const pureThreshold = 2.23;
    const saltThreshold = step === 0 ? 3.24 : 1.22;
    const start = step === 0 ? 0.95 : 3.71;
    const end = step === 0 ? 3.63 : 0.77;
    return {
      els: [
        vec(v(0, 0.48), v(0, 4.2), { tone: "ink" }), vec(v(0, 0.48), v(6.85, 0.48), { tone: "ink" }),
        txt(v(0, 4.33), "Sıcaklık", "n", { small: true }), txt(v(6.6, 0.28), "Zaman", "s", { small: true }),
        seg(v(0.06, pureThreshold), v(2.1, pureThreshold), { tone: "muted", dash: true }),
        txt(v(-0.15, pureThreshold), reference, "w", { small: true, bold: true }),
        poly([v(0.5, start), v(2.1, pureThreshold), v(6.1, pureThreshold)], { tone: "b", open: true, bold: true }),
        poly([v(0.5, start), v(3.65, saltThreshold), v(6.1, end)], { tone: "warn", open: true, bold: true }),
        ball(v(3.65, saltThreshold), 0.13, "warn"),
        txt(v(6.23, pureThreshold), "Saf su", "e", { small: true, bold: true }),
        txt(v(6.23, end), "Tuzlu su", "e", { small: true, bold: true }),
        ...pad(-1.54, 4.85, 8.27, -0.38),
      ],
      readout: [`${phase}. Saf suda ${reference}. Tuzlu suda ${comparison.toLowerCase()}.`, saltNote],
    };
  },
};
