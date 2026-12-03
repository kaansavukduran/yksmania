import { arrow, box, pad } from "./biologyFigures059Kit";
import { ball, seg, txt, v, type FigureDef } from "./figureKit";

export const anaerobicEnergyFigure: FigureDef = {
  caption: "Modelde doğrudan fosfat aktarımını zar üzerinden çalışan ATP üretimiyle karşılaştır.",
  alt: "İlk adımda bir ara ürünün fosfatı ADP’ye verilir. İkinci adımda elektronların zincirden nitrata ve protonların zarın öteki tarafına gidişi gösterilir. Son adımda ATP sentazdan dönen protonlar gösterilir.",
  steps: ["Fosfat doğrudan aktarılır", "Zincir proton farkı kurar", "ATP sentaz çalışır"],
  draw: (_value, step) => {
    const bounds = pad(v(-5.08, -2.86), v(5.08, 2.87));
    if (step === 0) {
      return {
        els: [
          ...bounds,
          ...box(0, 1.95, 5.1, 0.86, "Fosfatlı ara ürün", { tone: "a", fill: "a" }),
          arrow(v(0, 1.48), v(0, -0.12), "a"),
          txt(v(1.7, 0.94), "Fosfat aktarımı", "c", { small: true }),
          ...box(-2.81, -0.31, 3.45, 0.88, "ADP", { tone: "b", fill: "b" }),
          arrow(v(-1, -0.31), v(1, -0.31), "b"),
          ...box(2.81, -0.31, 3.45, 0.88, "ATP", { tone: "b", fill: "b" }),
          txt(v(0, -1.65), "Substrat düzeyinde", "c", { bold: true }),
        ],
        readout: ["Bir ara ürün ADP’ye fosfat verir. ATP bu aktarımda doğrudan oluşur."],
      };
    }
    const pumps = step === 1;
    return {
      els: [
        ...bounds,
        seg(v(-4.62, 0.39), v(4.62, 0.39), { tone: "muted" }),
        seg(v(-4.62, -0.34), v(4.62, -0.34), { tone: "muted" }),
        txt(v(-4.06, 1.03), "Zar dışı", "w", { small: true }),
        txt(v(-4.06, -2.4), "Hücre içi", "w", { small: true }),
        ...[-1.55, -0.70, 0.15].map((x) => ball(v(x, 1.76), 0.25, "b", "H⁺")),
        ...(pumps
          ? [
            ...box(0.70, 0.02, 2.44, 1.02, "ETS", { tone: "a", fill: "a" }),
            arrow(v(0.71, 0.64), v(0.71, 1.55), "b"),
            txt(v(-3.13, -1.04), "Elektron vericisi", "c", { small: true }),
            arrow(v(-2.55, -1.31), v(-0.44, -0.64), "a"),
            arrow(v(1.82, -0.69), v(3.24, -1.32), "a"),
            txt(v(3.38, -1.65), "Nitrat (NO₃⁻)", "c", { small: true }),
          ]
          : [
            ...box(0.70, 0.02, 2.65, 1.02, "ATP sentaz", { tone: "b", fill: "b" }),
            arrow(v(0.71, 1.53), v(0.71, 0.63), "b"),
            arrow(v(0.71, -0.62), v(0.71, -1.20), "b"),
            txt(v(0.71, -1.79), "ADP + Pᵢ → ATP", "c", { bold: true }),
          ]),
      ],
      readout: pumps
        ? ["Elektronlar zar zincirinden geçip nitrata ulaşır. Bu akışın sağladığı enerjiyle proton farkı kurulur."]
        : ["Protonlar ATP sentazdan geri geçer. Enzim, ADP ve inorganik fosfattan ATP üretir."],
    };
  },
};
