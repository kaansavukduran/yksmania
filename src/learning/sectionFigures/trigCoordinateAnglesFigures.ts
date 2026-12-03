import { chordAngle, chordRadius, curveAngle, curveFirstX } from "../trigCoordinateAngles";
import { circle, fmt, pol, poly, seg, txt, v, vec, type El, type FigureDef } from "./figureKit";

export const chordAngleFigure: FigureDef = {
  caption: "R noktasının açısını değiştir. İki kirişin karesi, koordinat uzaklığından hesaplanır. Oranı yarım açının tanjantıyla karşılaştır.",
  alt: "Dik eksenli çemberde S, pozitif x ekseninde. P, pozitif y ekseninde. R ikisi arasında hareket eder. R ile P ve S arasındaki kirişler farklı renkte çizilir.",
  param: { label: "R’nin merkez açısı", min: 15, max: 75, step: 15, init: 60, unit: "°", plain: true },
  draw: (degrees) => {
    const { x, y, chordToS, chordToP, ratio } = chordAngle(degrees);
    const O = v(0, 0);
    const P = v(0, chordRadius);
    const S = v(chordRadius, 0);
    const R = v(x, y);
    const els: El[] = [
      vec(v(-2.45, 0), v(2.85, 0), { tone: "muted", thin: true }),
      vec(v(0, -2.45), v(0, 2.85), { tone: "muted", thin: true }),
      circle(O, chordRadius, { tone: "ink", thin: true }),
      seg(O, R, { tone: "a", bold: true }),
      seg(P, R, { tone: "b", bold: true }),
      seg(S, R, { tone: "c", bold: true }),
      poly(Array.from({ length: 14 }, (_, index) => pol(0.66, degrees * index / 13)), { open: true, tone: "a", bold: true }),
      txt(v(-0.26, -0.27), "O", "w", { small: true }),
      txt(v(-0.26, 2.14), "P", "w", { tone: "b", small: true, bold: true }),
      txt(v(x + 0.25, y + 0.28), "R", "e", { tone: "a", small: true, bold: true }),
      txt(v(2.17, -0.3), "S", "c", { tone: "c", small: true, bold: true }),
      txt(v(2.93, 0), "x", "e", { small: true }),
      txt(v(0.25, 2.88), "y", "e", { small: true }),
      txt(v(-3, -2.7), " ", "c"),
      txt(v(3.33, 3.22), " ", "c"),
    ];
    return { els, readout: [
      `Merkez açısı ${degrees}°. RS² ≈ ${fmt(chordToS, 2)}. RP² ≈ ${fmt(chordToP, 2)}.`,
      `RS² / (8 − RP²) ≈ ${fmt(ratio, 3)}. tan(${fmt(degrees / 2, 1)}°) ≈ ${fmt(Math.tan(degrees * Math.PI / 360), 3)}.`,
    ] };
  },
};

export const curveAngleFigure: FigureDef = {
  caption: "L’nin yerini değiştir. Eğrinin üzerindeki K ve L noktalarına orijinden iki ışın çizilir. Açı, iki ışının eğiminden hesaplanır.",
  alt: "İlk bölgede y = 1/x eğrisi, üzerinde K ve L. İki ışın orijinden başlayıp bu noktalara gidiyor. Ölçülen açı ışınların arasında.",
  param: { label: "L’nin apsisi", min: 2, max: 4, step: 0.5, init: 3, plain: true },
  draw: (secondX) => {
    const { firstSlope, secondSlope, tangent } = curveAngle(secondX);
    const O = v(0, 0);
    const K = v(curveFirstX, 1 / curveFirstX);
    const L = v(secondX, 1 / secondX);
    const start = Math.atan(secondSlope) * 180 / Math.PI;
    const end = Math.atan(firstSlope) * 180 / Math.PI;
    const els: El[] = [
      vec(v(-0.2, 0), v(4.8, 0), { tone: "ink", thin: true }),
      vec(v(0, -0.3), v(0, 1.9), { tone: "ink", thin: true }),
      poly(Array.from({ length: 62 }, (_, index) => {
        const x = 0.62 + 4 * index / 61;
        return v(x, 1/x);
      }), { open: true, tone: "muted", bold: true }),
      seg(O, K, { tone: "b", bold: true }),
      seg(O, L, { tone: "c", bold: true }),
      seg(L, v(secondX, 0), { tone: "c", dash: true, thin: true }),
      poly(Array.from({ length: 14 }, (_, index) => pol(0.52, start + (end - start) * index / 13)), { open: true, tone: "a", bold: true }),
      circle(K, 0.035, { fill: "b", tone: "b" }),
      circle(L, 0.035, { fill: "c", tone: "c" }),
      txt(v(curveFirstX, 0.98), "K", "c", { tone: "b", bold: true, small: true }),
      txt(v(secondX, 0.87), "L", "c", { tone: "c", bold: true, small: true }),
      txt(v(3.94, 1.46), "y = 1/x", "c", { small: true }),
      txt(v(-0.24, -0.22), "O", "w", { small: true }),
      txt(v(4.9, -0.18), "x", "c", { small: true }),
      txt(v(-0.15, 1.84), "y", "w", { small: true }),
      txt(v(-0.63, -0.59), " ", "c"),
      txt(v(5.22, 2.22), " ", "c"),
    ];
    return { els, readout: [`K ışınının eğimi ≈ ${fmt(firstSlope, 3)}, L ışınının eğimi ≈ ${fmt(secondSlope, 3)}.`, `Aralarındaki açının tanjantı ≈ ${fmt(tangent, 3)}.`] };
  },
};
