import { percentOfThrows, trialPercent, trialSeries } from "../experimentalProbability";
import { poly, pt, seg, txt, v, vec, type El, type FigureDef } from "./figureKit";

const position = (n: number, p: number) => v(n / 10, p / 17);
const axes: El[] = [
  vec(position(0, 0), position(107, 0), { tone: "ink" }),
  vec(position(0, 0), position(0, 111), { tone: "ink" }),
  seg(position(0, 50), position(103, 50), { tone: "b", dash: true }),
  txt(position(0, 50), "%50", "w", { small: true, tone: "b" }),
  txt(position(0, 100), "%100", "w", { small: true }),
  txt(position(0, 0), "0", "sw", { small: true }),
  txt(position(0, 111), "Tura oranı", "n", { small: true }),
  txt(position(107, 0), "Atış", "e", { small: true }),
];
for (const n of [25, 50, 75, 100]) {
  axes.push(seg(position(n, -2), position(n, 2), { tone: "muted" }));
  axes.push(txt(position(n, -2), String(n), "s", { small: true }));
}

export const trialFigure: FigureDef = {
  caption: "Adil para modelinde teorik tura olasılığı %50 (kesik çizgi). Atış sayısını artırıp iki örnek serinin birikimli tura oranlarını sırayla oku.",
  alt: "Yatay eksende atış sayısı, düşey eksende yüzde tura oranı. Kesik yatay çizgi teorik yüzde elliyi, düz çizgi seçilen örnek serinin o ana kadarki oranını gösterir.",
  steps: ["Örnek seri 1", "Örnek seri 2"],
  param: { label: "Atış sayısı", min: 10, max: 100, step: 5, init: 10 },
  draw: (n, step) => {
    const series = trialSeries[step];
    const current = series[n - 1];
    return {
      els: [
        ...axes,
        poly(series.slice(0, n).map((row) => position(row.throws, percentOfThrows(row))), { tone: "a", open: true, bold: true }),
        pt(position(n, percentOfThrows(current)), undefined, "n", "a"),
      ],
      readout: [
        `${n} atışta ${current.heads} tura. Deneysel oran: ${current.heads}/${n} = %${trialPercent(current)}.`,
        "Adil para modelinin teorik tura olasılığı her adımda 1/2 = %50.",
      ],
    };
  },
};
