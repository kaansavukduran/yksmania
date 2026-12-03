import { originSecant, reflectionOnAxis } from "../axisGeometry";
import { circle, fmt, seg, txt, v, vec, type El, type FigureDef } from "./figureKit";

export const fixedMirrorFigure: FigureDef = {
  caption: "A noktasının yüksekliğini değiştir. P, A’nın 4 birim solunda kalır. Kesikli çember, A’ya 4 birim uzaklıktaki olası görüntüleri gösterir.",
  alt: "A merkezli çember ve yatay x ekseni. P çemberin solunda, A ile aynı yükseklikte. Çemberin x ekseniyle karşılaştığı noktalar olası yansımalardır.",
  param: { label: "A’nın yüksekliği", min: 1, max: 6, step: 1, init: 3, unit: "birim", plain: true },
  draw: (height) => {
    const A = v(5, height);
    const P = v(1, height);
    const images = reflectionOnAxis(height);
    const els: El[] = [
      vec(v(-0.4, 0), v(10, 0), { tone: "ink", thin: true }),
      txt(v(10.1, 0.62), "x", "c", { small: true }),
      circle(A, 4, { tone: "muted", dash: true }),
      seg(P, A, { tone: "b", thin: true }),
      circle(A, 0.12, { tone: "b", fill: "b" }),
      circle(P, 0.12, { tone: "b", fill: "b" }),
      txt(v(5, height + 0.55), "A", "c", { bold: true, small: true }),
      txt(v(0.5, height), "P", "w", { bold: true, small: true }),
      txt(v(-0.84, -3.4), " ", "c"),
      txt(v(10.5, 10.9), " ", "c"),
    ];
    for (const x of images) {
      const midpoint = v((x + 1) / 2, height / 2);
      els.push(seg(P, v(x, 0), { tone: "muted", thin: true }));
      els.push(seg(A, midpoint, { tone: "c", bold: true }));
      els.push(circle(v(x, 0), 0.13, { tone: "a", fill: "a" }));
      els.push(txt(v(x, -0.8), fmt(x, 2), "c", { small: true, bold: true }));
    }
    const result = images.length ? `Olası apsisler: ${images.map(x => fmt(x, 2)).join(" ve ")}.` : "Bu yükseklikte x ekseni üzerinde görüntü oluşmaz.";
    return { els, readout: [result, "Her olası görüntü için A ile orta nokta arasındaki doğru bir ayna verir."] };
  },
};

export const originSecantFigure: FigureDef = {
  caption: "Orijinden geçen doğrunun eğimini değiştir. Merkezden doğruya indirilen dikmenin uzunluğunu yarıçapla karşılaştır.",
  alt: "Merkezi x ekseninde olan çember, orijinden geçen eğik doğru ve merkezden doğruya indirilen dikme. Ortak noktalar varsa işaretlenir.",
  param: { label: "Doğrunun eğimi", min: -1.25, max: 1.25, step: 0.25, init: 0.5, plain: true },
  draw: (slope) => {
    const model = originSecant(slope);
    const xEnd = slope === 0 ? 17 : Math.min(17, 8 / Math.abs(slope));
    const els: El[] = [
      vec(v(-0.75, 0), v(17.5, 0), { tone: "muted", thin: true }),
      vec(v(0, -8.3), v(0, 8.3), { tone: "muted", thin: true }),
      circle(v(10, 0), 6, { tone: "b", bold: true }),
      seg(v(-0.6, -0.6 * slope), v(xEnd, xEnd * slope), { tone: "a", bold: true }),
      seg(v(10, 0), v(model.foot.x, model.foot.y), { tone: "c", dash: true, bold: true }),
      circle(v(10, 0), 0.2, { tone: "b", fill: "b" }),
      txt(v(10.3, -0.9), "M", "c", { bold: true, small: true }),
      txt(v(-0.5, -0.65), "O", "w", { small: true }),
      txt(v(17.5, -0.7), "x", "c", { small: true }),
      txt(v(-0.5, 8), "y", "w", { small: true }),
      txt(v(-1.3, 8.9), " ", "c"),
      txt(v(18.4, -8.9), " ", "c"),
    ];
    for (const point of model.points) els.push(circle(v(point.x, point.y), 0.23, { tone: "a", fill: "a" }));
    const result = { 0: "Ortak nokta yok.", 1: "Doğru çembere teğet.", 2: "Doğru çemberi iki noktada keser." }[model.points.length];
    return { els, readout: [`Dik uzaklık ≈ ${fmt(model.distance, 2)}. Yarıçap 6.`, result ?? ""] };
  },
};
