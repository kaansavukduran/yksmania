import { substancePaths } from "../substanceContext";
import { txt, v, vec, type FigureDef } from "./figureKit";
import { box, pad } from "./physicsFigures058Kit";

export const substanceContextFigure: FigureDef = {
  caption: "Bir örnek seç. Maddenin nereden geldiğini, izlediği yolu ve hangi canlı yapısına veya çevreye ulaştığını oku.",
  alt: "Üç kutu seçilen bir madde için kaynak, aradaki basamak ve ulaştığı ortamı oklarla birleştiriyor.",
  steps: substancePaths.map(({ name }) => name),
  draw: (_value, step) => {
    const { labels, detail } = substancePaths[step];
    return {
      els: [
        box(0.68, 2.88, 6.72, 3.69, "a"),
        box(0.68, 1.52, 6.72, 2.33, "b"),
        box(0.68, 0.16, 6.72, 0.97, step >= 2 ? "warn" : "c"),
        txt(v(3.7, 3.285), labels[0], "c", { small: true, bold: true }),
        txt(v(3.7, 1.925), labels[1], "c", { small: true, bold: true }),
        txt(v(3.7, 0.565), labels[2], "c", { small: true, bold: true }),
        vec(v(3.7, 2.84), v(3.7, 2.41), { tone: "ink", thin: true }),
        vec(v(3.7, 1.48), v(3.7, 1.05), { tone: "ink", thin: true }),
        ...pad(-0.14, 4.02, 7.54, -0.11),
      ],
      readout: [detail],
    };
  },
};
