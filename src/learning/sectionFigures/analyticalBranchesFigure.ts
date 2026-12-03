import { analysisBranches } from "../disciplineBranches";
import { txt, v, vec, type FigureDef } from "./figureKit";
import { box, pad } from "./physicsFigures058Kit";

export const analyticalBranchesFigure: FigureDef = {
  caption: "Aynı su örneğinde önce türü, sonra derişimi belirle. İki sonuçtan hangisinde sayı ve birim var?",
  alt: "Analitik kimyanın nitel ve nicel dalları iki okla ayrılır. Seçili dalın sorusu ve su örneğindeki bulgu altında gösterilir.",
  steps: analysisBranches.map(({ label }) => label),
  draw: (_value, step) => {
    const { question, finding, sample } = analysisBranches[step];
    return {
      els: [
        box(1.88, 2.9, 5.73, 3.66, "b"), txt(v(3.805, 3.28), "Analitik kimya", "c", { bold: true, small: true }),
        box(0.38, 1.58, 3.35, 2.32, step === 0 ? "a" : "muted"),
        box(4.25, 1.58, 7.22, 2.32, step === 1 ? "a" : "muted"),
        txt(v(1.865, 1.95), "Nitel", "c", { bold: step === 0, small: true }),
        txt(v(5.735, 1.95), "Nicel", "c", { bold: step === 1, small: true }),
        vec(v(3.13, 2.86), v(2.2, 2.36), { tone: "ink", thin: true }),
        vec(v(4.48, 2.86), v(5.4, 2.36), { tone: "ink", thin: true }),
        txt(v(3.8, 1.02), question, "c", { bold: true, small: true }),
        txt(v(3.8, 0.43), finding, "c", { small: true }),
        ...pad(-0.05, 3.99, 7.64, 0.06),
      ],
      readout: [sample],
    };
  },
};
