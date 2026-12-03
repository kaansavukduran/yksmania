import { ball, circle, poly, seg, txt, v, vec, type El, type FigureDef } from "./figureKit";
import { nf } from "./physicsFigures058Kit";
import { hillContactAt, hillContactLimit, hillRadius } from "../hillContactEvidence";

const radius = 3.35;
const curve = Array.from({ length: 31 }, (_, index) => {
  const angle = (index - 15) * Math.PI / 63;
  return v(radius * Math.sin(angle), radius * (Math.cos(angle) - 1));
});

export const hillContactFigure: FigureDef = {
  caption: "Aracı tümseğin tepesinde düşün. Sürati değiştirirken ağırlık ve yarıçap aynı kalır. Yol yalnız yukarı itebilir.",
  alt: "Çember yayı biçimindeki yolun tepesinde araç. Teğet sürat sağa, ağırlık aşağı, temas varsa yolun tepkisi yukarı gösterilir. Çemberin merkezi tepenin altındadır.",
  param: { label: "Aracın sürati", min: 0, max: 25, step: 5, init: 10, unit: " m/s", plain: true },
  draw: (speed) => {
    const { ratio, contact, requiredAcceleration } = hillContactAt(speed);
    const center = v(0, -radius);
    const car = contact ? "b" : "muted";
    const els: El[] = [
      poly(curve, { open: true, tone: "ink", bold: true }),
      seg(v(0, 0), center, { dash: true, thin: true, tone: "muted" }),
      ball(center, 0.075, "ink"),
      txt(v(0, -1.97), `r = ${hillRadius} m`, "e", { small: true }),
      txt(v(0, -radius - 0.23), "merkez", "c", { tone: "muted", small: true }),
      poly([v(-0.76, 0.22), v(-0.72, 0.48), v(-0.40, 0.55), v(-0.22, 0.86), v(0.35, 0.86), v(0.52, 0.51), v(0.78, 0.42), v(0.78, 0.22)], {
        tone: car, fill: car,
      }),
      circle(v(-0.48, 0.12), 0.12, { tone: car, fill: car }),
      circle(v(0.50, 0.12), 0.12, { tone: car, fill: car }),
      vec(v(0, 0.50), v(0, -0.77), { tone: "warn", bold: true }),
      txt(v(-0.18, -0.69), "mg", "w", { tone: "warn", small: true }),
      txt(v(-2.91, -3.86), " ", "c"), txt(v(2.91, 2.15), " ", "c"),
    ];
    if (speed > 0) {
      els.push(vec(v(0.98, 0.56), v(0.98 + speed / 25, 0.56), { tone: "c", bold: true }));
      els.push(txt(v(1.60, 0.90), "v", "c", { tone: "c", small: true }));
    }
    if (contact && ratio > 1e-9) {
      els.push(vec(v(0, 0.54), v(0, 0.54 + 1.27 * ratio), { tone: "a", bold: true }));
      els.push(txt(v(-0.22, 1.12 + ratio * 0.38), "N", "w", { tone: "a", small: true }));
    } else {
      els.push(txt(v(-0.25, 1.30), "N = 0", "w", { tone: "muted", small: true }));
    }
    if (!contact) els.push(txt(v(0, 1.92), "Temas korunmaz", "c", { tone: "muted", small: true }));
    return {
      els,
      readout: [
        contact
          ? `${ratio > 1e-9 ? "Temas var." : "Temas sınırı."} Gerekli merkezcil ivme ${nf(requiredAcceleration, 2)} m/s². N/(mg) = ${nf(ratio, 2)}.`
          : `Temas korunmaz. ${nf(requiredAcceleration, 2)} m/s² için yolun aracı aşağı çekmesi gerekirdi. Normal kuvvet sıfır.`,
        `Sınır sürati √(gr) ≈ ${nf(hillContactLimit, 2)} m/s. Şekil yalnız tepe noktasındaki kuvvetleri gösterir.`,
      ],
    };
  },
};
