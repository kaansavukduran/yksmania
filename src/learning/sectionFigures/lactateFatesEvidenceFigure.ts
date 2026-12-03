import { arrow, box, pad } from "./biologyFigures059Kit";
import { poly, seg, txt, v, type El, type FigureDef } from "./figureKit";

const muscleFibers = (x: number, y: number): El[] => [-0.27, 0, 0.27].flatMap(offset => [
  poly([v(x - 1.23, y + offset), v(x - 0.78, y + offset + 0.11), v(x + 0.81, y + offset + 0.11),
    v(x + 1.23, y + offset), v(x + 0.81, y + offset - 0.11), v(x - 0.78, y + offset - 0.11)],
  { tone: "a", fill: "a", thin: true }),
  ...[-0.45, -0.15, 0.15, 0.45].map(stripe => seg(v(x + stripe, y + offset - 0.08), v(x + stripe, y + offset + 0.08), { tone: "a", thin: true })),
]);

const liverOutline = poly([
  v(-4.16, 0.23), v(-4.30, 0.67), v(-3.99, 1.19), v(-3.32, 1.34), v(-2.77, 1.15),
  v(-2.07, 1.06), v(-1.67, 0.82), v(-2.37, 0.44), v(-3.05, 0.44), v(-3.43, 0.04), v(-3.96, -0.10),
], { tone: "warn", fill: "warn", thin: true, smooth: true });

export const lactateFatesFigure: FigureDef = {
  caption: "Modelde kandaki laktatı iki olası kullanım yolunda izle.",
  alt: "İlk çizimde kas liflerinden kana laktat oku çıkar. Sonraki çizimler laktatın yeniden piruvata dönüp oksitlenmesini ve karaciğerde glikoz sentezine katılmasını gösterir.",
  steps: ["Kas ve kan", "Yeniden oksitlenme", "Karaciğerde glikoz"],
  draw: (_value, step) => {
    const bounds = pad(v(-5.10, -2.45), v(5.10, 2.75));
    if (step === 0) {
      return {
        els: [
          ...bounds,
          txt(v(-2.75, 2.01), "Kas hücresi", "c", { bold: true }),
          ...muscleFibers(-2.75, 1.0),
          ...box(-2.75, -0.30, 3.51, 0.88, "Piruvat → Laktat", { tone: "a", fill: "a" }),
          arrow(v(-0.84, -0.30), v(0.86, -0.30), "b"),
          ...box(2.65, -0.30, 3.41, 0.88, "Kandaki laktat", { tone: "b", fill: "b" }),
        ],
        readout: ["Kas hücrelerinde oluşan laktatın bir bölümü kana geçebilir."],
      };
    }
    if (step === 1) {
      return {
        els: [
          ...bounds,
          ...box(0, 1.82, 5.4, 0.86, "Laktat", { tone: "b", fill: "b" }),
          arrow(v(0, 1.32), v(0, 0.93), "b"),
          ...box(0, 0.42, 5.4, 0.86, "Piruvat", { tone: "a", fill: "a" }),
          arrow(v(0, -0.04), v(0, -0.57), "a"),
          ...box(0, -1.08, 5.4, 0.86, "Oksijenli solunum", { tone: "a", fill: "a" }),
        ],
        readout: ["Uygun dokularda laktat piruvata dönüşebilir. Piruvat oksijenli solunumda işlenebilir."],
      };
    }
    return {
      els: [
        ...bounds,
        txt(v(-3.03, 2.03), "Karaciğer", "c", { bold: true }),
        liverOutline,
        ...box(1.95, 1.77, 4.80, 0.86, "2 laktat (6 C)", { tone: "b", fill: "b" }),
        arrow(v(1.95, 1.25), v(1.95, 0.96), "b"),
        ...box(1.95, 0.44, 4.80, 0.86, "2 piruvat (6 C)", { tone: "a", fill: "a" }),
        arrow(v(1.95, -0.04), v(1.95, -0.52), "a"),
        ...box(1.95, -1.05, 4.80, 0.86, "1 glikoz (6 C)", { tone: "a", fill: "a" }),
        txt(v(-2.38, -0.82), "Enerji harcanır", "c", { tone: "warn", small: true }),
      ],
      readout: ["Karaciğerde iki laktatın toplam altı karbonu bir glikozun yapımına katılabilir. Glikoz sentezi enerji gerektirir."],
    };
  },
};
