import { comparisonFrequencyHz, pitchWindowState, soundPitchWindowMs } from "../soundPitchObservation";
import { fmt, poly, seg, txt, v, type FigureDef } from "./figureKit";

export const soundPitchFigure = {
  caption: "İki grafikte de 20 milisaniye gösteriliyor. İkinci sesin frekansını değiştir ve tam titreşimleri say.",
  alt: "Ortak 0–20 milisaniye ölçeğinde iki dalga. Tepe yükseklikleri eşit. İkinci dalganın frekansı artırılınca aynı aralıktaki titreşim sayısı artar.",
  param: { label: "İkinci sesin frekansı", unit: " Hz", min: 200, max: 500, step: 50, init: 400 },
  draw: (frequency) => {
    const first = pitchWindowState(comparisonFrequencyHz);
    const second = pitchWindowState(frequency);
    const trace = (cycles: number, center: number) => Array.from({ length: 181 }, (_, i) => {
      const share = i / 180;
      return v(8 * share, center + .55 * Math.sin(2 * Math.PI * cycles * share));
    });
    return {
      els: [
        ...[0, 2, 4, 6, 8].map((x) => seg(v(x, -1.93), v(x, 1.72), { tone: "muted", thin: true, dash: true })),
        seg(v(0, 1), v(8, 1), { tone: "muted", thin: true }),
        seg(v(0, -1.28), v(8, -1.28), { tone: "muted", thin: true }),
        poly(trace(first.cycles, 1), { tone: "a", open: true, bold: true }),
        poly(trace(second.cycles, -1.28), { tone: "c", open: true, bold: true }),
        txt(v(4, 2.05), `Birinci ses · ${fmt(first.frequencyHz)} Hz`, "c", { small: true }),
        txt(v(4, -.23), `İkinci ses · ${fmt(second.frequencyHz)} Hz`, "c", { small: true }),
        txt(v(0, -2.22), "0 ms", "c", { small: true }),
        txt(v(8, -2.22), `${soundPitchWindowMs} ms`, "c", { small: true }),
      ],
      readout: [
        `Birinci ses ${fmt(first.cycles)} tam titreşim. İkinci ses ${fmt(second.cycles)} tam titreşim.`,
        `İkinci sesin periyodu ${fmt(second.periodMs, 2)} ms.`,
      ],
    };
  },
} satisfies FigureDef;
