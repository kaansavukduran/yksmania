import { fmt, poly, pt, seg, txt, v, vec, type El, type FigureDef } from "./figureKit";

import {
  derivativeExampleAt, derivativeFrom, derivativeNumber, derivativeSignExamples, derivativeTo,
} from "../derivativeSign";

const axis = [
  { yScale: 0.62, bounds: [-2.7, 9.8], marks: [-2, 2, 4, 6, 8] },
  { yScale: 0.34, bounds: [-4, 17.5], marks: [-4, 4, 8, 12, 16] },
] as const;

export const derivativeSignFigure: FigureDef = {
  caption: "Sürgüyle noktayı değiştir. Nokta f(x)’in yüksekliğini, kesik teğet f′(x)’in yerel yönünü gösterir. Sonra x³ ile karşılaştır.",
  alt: "Yatay x ve düşey f(x) eksenlerinde seçilen polinom grafiği. Hareketli teğetin ölçüsü grafiğin altında yazılır. İç kritik noktalar ile gösterilen kapalı aralığın uçları işaretlenmiştir.",
  steps: derivativeSignExamples.map(({ label }) => label),
  param: { label: "Teğetin değdiği x", min: derivativeFrom, max: derivativeTo, step: 0.25, init: -1 },
  draw: (x, mode) => {
    const model = derivativeSignExamples[mode];
    const { yScale, bounds, marks } = axis[mode];
    const { value, slope } = derivativeExampleAt(x, mode);
    const p = (x: number, y: number) => v(2 * x, yScale * y);
    const xLabelRow = bounds[0] - 0.5 / yScale;
    const reach = Math.min(0.5, 1.5 / Math.max(1, Math.abs(slope)));
    const first = derivativeFrom;
    const last = derivativeTo;
    const curve = Array.from({ length: 81 }, (_, i) => {
      const x = first + (last - first) * i / 80;
      return p(x, model.f(x));
    });
    const selected = p(x, value);
    const critical = model.critical.map((root) => pt(p(root, model.f(root)), undefined, "n", "ink"));
    const els: El[] = [
      vec(p(-1.85, 0), p(2.85, 0), { tone: "ink" }),
      vec(p(0, bounds[0]), p(0, bounds[1]), { tone: "ink" }),
      txt(p(2.85, 0), "x", "e", { small: true }),
      txt(p(0, bounds[1]), "f(x)", "n", { small: true }),
      ...[-1, 1, 2].flatMap((n) => [
        seg(p(n, xLabelRow), p(n, 0), { tone: "muted", dash: true, thin: true }),
        seg(p(n, -0.25), p(n, 0.25), { tone: "ink" }),
        txt(p(n, xLabelRow), fmt(n), "s", { small: true }),
      ]),
      ...marks.flatMap((n) => [
        seg(p(-0.06, n), p(0.06, n), { tone: "muted" }), txt(p(-0.09, n), fmt(n), "w", { small: true }),
      ]),
      poly(curve, { tone: "a", open: true, bold: true, smooth: true }),
      pt(p(first, model.f(first)), undefined, "nw", "ink"),
      pt(p(last, model.f(last)), undefined, "ne", "ink"),
      ...critical,
      seg(p(x - reach, value - slope * reach), p(x + reach, value + slope * reach), { tone: "b", dash: true, bold: true }),
      pt(selected, undefined, "ne", "b"),
    ];
    const direction = slope === 0
      ? "Yatay teğet. Sol ve sağdaki işareti karşılaştır."
      : slope > 0 ? "Teğetin eğimi pozitif." : "Teğetin eğimi negatif.";
    return {
      els,
      readout: [
        `f(x) = ${model.formula}. x = ${fmt(x, 2)} için f(x) = ${fmt(value, 3)} ve f′(x) = ${fmt(slope, 3)}. ${direction}`,
        mode === 0
          ? `Türev −1’in iki yanında + → −, 1’in iki yanında − → +. Kapalı aralığın mutlak en büyük değeri sağ uçta ${derivativeNumber(model.f(last))}.`
          : "f′(0) = 0. Türev 0’ın iki yanında pozitif, grafik 0’dan geçerken artmayı sürdürür.",
      ],
    };
  },
};
