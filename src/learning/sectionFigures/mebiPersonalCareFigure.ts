import { personalCareSamples } from "../mebiPersonalCare";
import { poly, seg, txt, v, type El, type FigureDef } from "./figureKit";
import { box, pad } from "./physicsFigures058Kit";

const containers: Record<typeof personalCareSamples[number]["kind"], El[]> = {
  pump: [
    box(0.85, 0.18, 2.78, 1.92, "b"), box(1.51, 1.91, 2.17, 2.26, "muted"),
    seg(v(1.85, 2.26), v(1.85, 2.63), { tone: "ink", bold: true }),
    seg(v(1.85, 2.63), v(2.7, 2.63), { tone: "ink", bold: true }),
    seg(v(2.7, 2.63), v(2.85, 2.49), { tone: "ink", bold: true }),
    box(1.22, 0.66, 2.4, 1.23, "a"),
  ],
  shampoo: [
    poly([v(1.13, 0.13), v(2.55, 0.13), v(2.71, 0.48), v(2.56, 1.99), v(2.24, 2.23), v(1.48, 2.23), v(1.07, 1.99), v(0.97, 0.48)], { fill: "c", tone: "c", thin: true }),
    box(1.49, 2.24, 2.23, 2.62, "a"), box(1.36, 0.7, 2.32, 1.58, "b"),
  ],
  toothpaste: [
    poly([v(1.11, 2.6), v(2.62, 2.6), v(2.23, 0.72), v(1.51, 0.72)], { fill: "b", tone: "b", thin: true }),
    box(1.55, 0.34, 2.19, 0.72, "a"),
    seg(v(0.64, 0.37), v(0.64, 2.05), { tone: "ink", bold: true }), box(0.36, 2.05, 0.85, 2.58, "c"),
  ],
  bleach: [
    poly([v(0.95, 0.14), v(2.81, 0.14), v(2.93, 0.46), v(2.78, 1.66), v(2.29, 2.16), v(2.19, 2.32), v(1.53, 2.32), v(1.37, 2.04), v(0.88, 1.63)], { fill: "muted", tone: "ink", thin: true }),
    box(1.53, 2.32, 2.19, 2.62, "b"), box(1.25, 0.62, 2.54, 1.31, "warn"),
  ],
  tablets: [
    box(1.01, 0.23, 2.7, 0.75, "muted"),
    box(0.91, 0.75, 2.59, 1.29, "b"),
    box(1.14, 1.29, 2.8, 1.82, "muted"),
    poly([v(1.14, 1.82), v(2.8, 1.82), v(2.61, 2.08), v(1.32, 2.08)], { fill: "muted", tone: "ink", thin: true }),
  ],
};

export const mebiPersonalCareFigure: FigureDef = {
  caption: "Ürünü değiştir. Soldaki çizim ambalajı veya biçimi, sağdaki kutu etikette aranacak içeriği gösterir.",
  alt: "Beş ürün sırayla görülür. Pompalı şişe, şampuan şişesi, diş macunu ve fırça, sıvı kap ve üç katı tablet çizimlerinin yanında etiket örneği bulunur.",
  steps: personalCareSamples.map(({ label }) => label),
  draw: (_value, step) => {
    const { kind, label, shape, evidence, purpose, limit } = personalCareSamples[step];
    return {
      els: [
        ...containers[kind],
        txt(v(1.88, -0.26), shape, "s", { small: true }),
        box(3.4, 0.51, 7.17, 2.18, "a"),
        txt(v(5.285, 1.75), label, "c", { small: true, bold: true }),
        txt(v(5.285, 0.99), evidence, "c", { small: true }),
        ...pad(-0.36, 2.97, 7.55, -0.77),
      ],
      readout: [purpose, limit],
    };
  },
};
