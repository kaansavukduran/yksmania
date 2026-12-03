import { aqueousSamples, soluteCount } from "../mebiAqueousParticles";
import { ball, txt, v, type El, type FigureDef } from "./figureKit";
import { box, pad } from "./physicsFigures058Kit";

export const mebiAqueousParticlesFigure: FigureDef = {
  caption: "Üç çözüneni aynı sayıda başlangıç birimiyle karşılaştır. Nötr birimleri ve hareketli iyonları ayrı say.",
  alt: "Sol kutuda nötr çözünen türler, sağda artı ve eksi yüklü iyonlar sayılır. Su molekülleri şemaya çizilmez.",
  steps: aqueousSamples.map(({ label }) => label),
  draw: (_value, step) => {
    const { molecule, positive, negative, separated, detail } = aqueousSamples[step];
    const neutral = soluteCount - separated;
    const els: El[] = [
      box(0, 0, 3.05, 2.55, "muted", false), box(3.8, 0, 8.05, 2.55, "b", false),
      txt(v(1.52, 2.73), `Nötr birim: ${neutral}`, "n", { small: true }),
      txt(v(5.92, 2.73), `İyon: ${2 * separated}`, "n", { small: true }),
      ...pad(-0.38, 3.32, 8.43, -0.38),
    ];
    for (let i = 0; i < neutral; i++) {
      els.push(ball(v(0.8 + 1.44 * (i % 2), 2.0 - 0.72 * Math.floor(i / 2)), 0.25, "muted"));
    }
    if (neutral) els.push(txt(v(1.52, 0.1), molecule, "n", { small: true }));
    for (let i = 0; i < separated; i++) {
      const x = 4.63 + 1.28 * (i % 3);
      const y = 2.17 - 1.06 * Math.floor(i / 3);
      els.push(ball(v(x - 0.26, y), 0.21, "warn", "+"), ball(v(x + 0.26, y - 0.4), 0.21, "a", "−"));
    }
    if (separated) {
      els.push(txt(v(5.92, 0.1), `${positive} ve ${negative}`, "n", { small: true }));
    }
    return { els, readout: [detail, `Çizim: ${neutral} nötr birim ve ${2 * separated} hareketli iyon.`] };
  },
};
