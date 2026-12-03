import { plateDropRelativeForces } from "../plateDropEvidence";
import { ball, seg, txt, v, vec, type El, type FigureDef } from "./figureKit";
import { nf, pad } from "./physicsFigures058Kit";

export const plateDropFigure: FigureDef = {
  caption: "Levha aralığı sabit. Gerilimi ilk değerinin katı olarak değiştir. Elektrik kuvveti ve ağırlık okları ortak kuvvet ölçeğindedir. Hız oku gerilim değişikliğinden hemen sonraki yönü gösterir.",
  alt: "Üst pozitif levha ve alt negatif levha arasında alan aşağı. Ortadaki negatif damlanın elektrik kuvveti oku yukarı, ağırlığı aşağı. Sağda ayrı bir aşağı hız oku ve net kuvvet bilgisi.",
  param: { label: "Gerilim / ilk gerilim", min: 0.5, max: 1.5, step: 0.25, init: 1 },
  draw: ratio => {
    const forces = plateDropRelativeForces(ratio);
    const arrowScale = 0.86;
    const els: El[] = [
      seg(v(0, 2.15), v(4.5, 2.15), { bold: true, tone: "warn" }),
      seg(v(0, -2.15), v(4.5, -2.15), { bold: true, tone: "b" }),
      txt(v(2.25, 2.36), "Üst levha (+)", "n", { small: true, tone: "warn" }),
      txt(v(2.25, -2.36), "Alt levha (−)", "s", { small: true, tone: "b" }),
      vec(v(0.72, 0.65), v(0.72, -0.42), { tone: "c" }),
      txt(v(0.72, 0.87), "E", "n", { small: true, tone: "c", bold: true }),
      ball(v(2.25, 0), 0.21, "b", "−"),
      vec(v(2.25, 0), v(2.25, forces.electric * arrowScale), { tone: "a", bold: true }),
      vec(v(2.25, 0), v(2.25, forces.weight * arrowScale), { tone: "warn", bold: true }),
      txt(v(2.47, 0.69), "Fₑ", "e", { small: true, tone: "a", bold: true }),
      txt(v(2.47, -0.74), "mg", "e", { small: true, tone: "warn" }),
      vec(v(3.9, 0.4), v(3.9, -0.54), { tone: "b" }),
      txt(v(3.9, 0.64), "ilk hız", "n", { small: true, tone: "b" }),
      ...pad(-0.55, 3, 5.05, -3),
    ];
    const direction = forces.net === 0 ? "ivme sıfır" : forces.net > 0 ? "ivme yukarı" : "ivme aşağı";
    return {
      els,
      readout: [
        `Yukarıyı artı al: Fₑ = ${nf(forces.electric, 2)} mg. Net kuvvet = ${nf(forces.net, 2)} mg, ${direction}.`,
        forces.net === 0 ? "Damla aşağı sabit hızla ilerler." : "Gerilim değiştiğinde hız ilk anda hâlâ aşağıdır.",
      ],
    };
  },
};
