import { goldSigns, matterClassification } from "../symbolHistoryAndMatter";
import { circle, seg, txt, v, vec, type El, type FigureDef } from "./figureKit";
import { box, pad } from "./physicsFigures058Kit";

export const matterTreeFigure: FigureDef = {
  caption: "Bir örnek seç. Önce saf madde veya karışım dalına git, sonra daha ayrıntılı sınıfını ve örneğini oku.",
  alt: "Madde, saf madde ve karışım dallarına ayrılıyor. Seçilen dalın altında element, bileşik, homojen karışım veya heterojen karışım örneği açılır.",
  steps: matterClassification.map(({ label }) => label),
  draw: (_value, step) => {
    const { category, description, example, label } = matterClassification[step];
    const pure = category === "Saf madde";
    return {
      els: [
        box(1.88, 3.04, 5.72, 3.77, "muted"), txt(v(3.8, 3.405), "Madde", "c", { bold: true }),
        box(0.24, 1.93, 3.43, 2.63, pure ? "a" : "muted"),
        box(4.17, 1.93, 7.36, 2.63, pure ? "muted" : "a"),
        txt(v(1.835, 2.28), "Saf madde", "c", { small: true, bold: pure }),
        txt(v(5.765, 2.28), "Karışım", "c", { small: true, bold: !pure }),
        vec(v(3.24, 3.02), v(2.11, 2.67), { tone: "ink", thin: true }),
        vec(v(4.36, 3.02), v(5.49, 2.67), { tone: "ink", thin: true }),
        vec(v(pure ? 1.88 : 5.72, 1.89), v(pure ? 3.01 : 4.59, 1.35), { tone: "ink", thin: true }),
        box(1.22, 0.57, 6.38, 1.3, "b"),
        txt(v(3.8, 0.935), label, "c", { small: true, bold: true }),
        txt(v(3.8, 0.28), example, "s", { small: true }),
        ...pad(-0.16, 4.05, 7.76, -0.13),
      ],
      readout: [description],
    };
  },
};

const marks: Record<(typeof goldSigns)[number]["id"], El[]> = {
  sun: [
    circle(v(3, 1.5), 0.56, { tone: "a", fill: "a" }),
    ...Array.from({ length: 8 }, (_, index) => {
      const angle = index * Math.PI / 4;
      const x = Math.cos(angle);
      const y = Math.sin(angle);
      return seg(v(3 + x * 0.79, 1.5 + y * 0.79), v(3 + x * 1.05, 1.5 + y * 1.05), { tone: "a" });
    }),
  ],
  dot: [
    circle(v(3, 1.5), 0.73, { tone: "ink" }),
    circle(v(3, 1.5), 0.14, { tone: "ink", fill: "ink", bold: true }),
  ],
  letter: [circle(v(3, 1.5), 0.73, { tone: "ink" }), txt(v(3, 1.5), "G", "c", { bold: true })],
  modern: [txt(v(3, 1.5), "Au", "c", { bold: true })],
};

export const goldSignFigure: FigureDef = {
  caption: "Altının tarihsel işaretlerini ve bugünkü sembolünü karşılaştır.",
  alt: "Altın için Güneş, noktalı çember, çember içinde G ve güncel Au gösterimleri sırayla açılır.",
  steps: goldSigns.map(({ period }) => period),
  draw: (_value, step) => {
    const { id, period, sign, description } = goldSigns[step];
    return {
      els: [
        txt(v(3, 2.89), period, "c", { bold: true }),
        ...marks[id],
        ...(id === "modern" ? [] : [txt(v(3, 0.18), sign, "s", { small: true })]),
        ...pad(-0.2, 3.3, 6.2, -0.24),
      ],
      readout: [description],
    };
  },
};
