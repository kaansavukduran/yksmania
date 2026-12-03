import { consecutivePolygonProducts } from "../polygonProducts";
import { poly, regular, seg, txt, v, type El, type FigureDef } from "./figureKit";

export const polygonProductsFigure: FigureDef = {
  caption: "Sekizgenin içindeki sayıyı değiştir. İki sıradaki ortak çarpanları işaretleyince kalan uçları oku.",
  alt: "Sekizgen ve altıgen yanında, kurala göre oluşan iki çarpan sırası. Ortak altı çarpan ikinci adımda çizilir. Üçüncü adımda kalan iki uç ve çarpımları yazılır.",
  param: { label: "Sekizgenin içindeki sayı", min: 1, max: 7, step: 1, init: 7, plain: true },
  steps: ["Çarpanları yaz", "Ortak çarpanları sil", "İki ucu çarp"],
  draw: (firstLabel, step) => {
    const { numerator, denominator, ends, quotient } = consecutivePolygonProducts(firstLabel);
    const els: El[] = [
      poly(regular(8, 0.65, 22.5, v(-5.5, 1.2)), { tone: "b", fill: "b", bold: true }),
      poly(regular(6, 0.65, 0, v(-5.5, -0.85)), { tone: "c", fill: "c", bold: true }),
      txt(v(-5.5, 1.2), String(firstLabel), "c", { bold: true }),
      txt(v(-5.5, -0.85), String(firstLabel + 1), "c", { bold: true }),
      seg(v(-6.2, 0.22), v(6.2, 0.22), { tone: "ink" }),
    ];
    for (const [values, y, start] of [[numerator, 1.2, 0], [denominator, -0.85, 1]] as const) {
      values.forEach((value, index) => {
        const x = -3.6 + (index + start) * 1.34;
        const cancelled = step > 0 && denominator.includes(value);
        els.push(txt(v(x, y), String(value), "c", { tone: cancelled ? "muted" : "ink", bold: !cancelled }));
        if (cancelled) els.push(seg(v(x - 0.34, y - 0.22), v(x + 0.34, y + 0.22), { tone: "muted", bold: true }));
      });
    }
    return { els, readout: [
      `Pay ${numerator.join(" · ")}. Payda ${denominator.join(" · ")}.`,
      step === 0 ? "İki sıradaki ortak sayıları ara." : step === 1
        ? `Kalan uçlar ${ends[0]} ve ${ends[1]}.`
        : `${ends[0]} × ${ends[1]} = ${quotient}.`,
    ] };
  },
};
