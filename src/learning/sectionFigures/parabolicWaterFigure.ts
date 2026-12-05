import { parabolicReflectionAt, parabolaVertexCm } from "../parabolicWater";
import { fmt, poly, pt, seg, txt, v, vec, type FigureDef } from "./figureKit";

export const parabolicWaterFigure = {
  caption: "Odağı hareket ettir. Parabolik engelin yüzeyi ve yansıma okları aynı hesaptan değişir.",
  alt: "Sağda sola açılan parabolik engel. Soldan eksene paralel gelen üç yol, engelde yön değiştirip F odağında birleşir.",
  param: { label: "Odak uzaklığı", unit: " cm", min: 1.5, max: 3, step: .5, init: 2 },
  draw: (distance) => {
    const focus = parabolicReflectionAt(distance, 0).focusX;
    const paths = [-2, 0, 2].map((y) => ({ y, ...parabolicReflectionAt(distance, y) }));
    const outline = Array.from({ length: 25 }, (_, i) => {
      const y = -2.4 + i * .2;
      return v(parabolicReflectionAt(distance, y).hitX, y);
    });
    return {
      els: [
        seg(v(0, 0), v(parabolaVertexCm + .4, 0), { tone: "muted", dash: true }),
        poly(outline, { tone: "ink", open: true, bold: true, smooth: true }),
        seg(v(0, -2.3), v(0, 2.3), { tone: "a", dash: true }),
        ...paths.flatMap(({ y, hitX, reflected, reflectedLength }) => [
          vec(v(0, y), v(hitX, y), { tone: "a" }),
          vec(v(hitX, y), v(hitX + reflected[0] * reflectedLength, y + reflected[1] * reflectedLength), { tone: "c", dash: true }),
        ]),
        pt(v(focus, 0), "F", "s", "c"),
        txt(v(4.75, 2.75), "Engel", "c", { small: true }),
        txt(v(.95, 2.6), "Gelen yollar", "c", { small: true }),
      ],
      readout: [
        `Odak uzaklığı ${fmt(distance)} cm. Eksen ve kenar yolu ${fmt(paths[0].pathLength)} cm.`,
        "Üç yansıyan yol F odağında buluşur.",
      ],
    };
  },
} satisfies FigureDef;
