import { closedVaporCount, closedVaporStages } from "../mebiClosedVapor";
import { circle, poly, seg, txt, v, vec, type El, type FigureDef } from "./figureKit";
import { box, pad } from "./physicsFigures058Kit";

const fullSurface = 1.18;
const liquidSites = [
  [0.40, 0.28], [0.91, 0.30], [1.43, 0.30], [1.99, 0.26], [2.52, 0.29],
  [0.53, 0.72], [1.10, 0.76], [1.62, 0.69], [2.18, 0.73], [2.75, 0.71],
  [0.32, 1.00], [0.89, 0.96], [1.75, 0.97], [2.40, 1.00],
] as const;
const vaporSites = [
  [0.68, 1.98], [2.33, 2.02], [1.25, 2.37], [1.90, 2.29], [0.98, 1.62], [2.44, 1.67],
] as const;

export const mebiClosedVaporFigure: FigureDef = {
  caption: "Kap sabit sıcaklıkta ve kapalı. Her adımın süresi eşit. Noktalar adım başındaki tanecikleri, oklar o sürede iki yönde kaç taneciğin geçtiğini gösterir.",
  alt: "Kapaklı şişenin altında sıvı, üstünde buhar var. Yukarı ok buharlaşmayı, aşağı ok yoğuşmayı gösterir. Son adımda oklar eş uzunluktadır.",
  steps: closedVaporStages.map(({ name }) => name),
  draw: (_value, step) => {
    const phase = closedVaporStages[step];
    const liquidFraction = phase.liquid / closedVaporCount;
    const els: El[] = [
      box(0.1, 0.04, 3, fullSurface * liquidFraction, "b"),
      poly([v(0, 0), v(3.1, 0), v(3.1, 2.45), v(2.05, 2.96), v(2.05, 3.38), v(1.05, 3.38), v(1.05, 2.96), v(0, 2.45)], { tone: "ink" }),
      seg(v(0.90, 3.40), v(2.20, 3.40), { tone: "ink", bold: true }),
      ...liquidSites.slice(0, phase.liquid).map(([x, y]) => circle(v(x, y * liquidFraction), 0.06, { tone: "ink", fill: "ink" })),
      ...vaporSites.slice(0, phase.vapor).map(([x, y]) => circle(v(x, y), 0.09, { tone: "c", fill: "c" })),
    ];
    const center = 2.10;
    const arrowDistance = phase.evaporated * 0.27;
    els.push(vec(v(3.75, center - arrowDistance), v(3.75, center), { tone: "a", bold: true }));
    if (phase.condensed > 0) {
      els.push(vec(v(4.70, center), v(4.70, center - phase.condensed * 0.27), { tone: "c", bold: true }));
    } else {
      els.push(seg(v(4.54, center), v(4.86, center), { tone: "muted" }));
    }
    els.push(
      txt(v(3.75, center + 0.28), `${phase.evaporated} ↑`, "n", { small: true, tone: "a", bold: true }),
      txt(v(4.70, center + 0.28), `${phase.condensed} ↓`, "n", { small: true, tone: "c", bold: true }),
      ...pad(-0.4, 3.82, 5.15, -0.32),
    );
    return {
      els,
      readout: [
        `Başlangıçta sıvıda ${phase.liquid}, buharda ${phase.vapor} tanecik. Toplam ${closedVaporCount}.`,
        `${phase.evaporated} buharlaşır, ${phase.condensed} yoğuşur. Buhardaki sayı ${phase.after} olur.`,
        phase.after === phase.vapor ? "Geçişler eşit hızda sürer. Buhar miktarı ve basınç sabit kalır." : "Buhara geçen daha fazla. Buhar miktarı artar.",
      ],
    };
  },
};
