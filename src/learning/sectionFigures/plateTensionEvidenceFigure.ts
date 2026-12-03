import { plateTensionAt } from "../plateTensionEvidence";
import { ball, seg, txt, v, vec, type El, type FigureDef } from "./figureKit";
import { nf, pad } from "./physicsFigures058Kit";

export const plateTensionFigure: FigureDef = {
  caption: "Ağırlığın elektrik kuvvetine oranını değiştir. Kuvvet okları ortak ölçek kullanır. İpin düşeyle açısı gerilmenin yatay ve düşey bileşenlerinden hesaplanır.",
  alt: "Solda sabit ip bağlantısı. Sağda pozitif boncuk, sağa elektrik kuvveti ve ip boyunca bağlantıya bakan gerilme. Ağırlık varsa boncuktan aşağı yönlü ok. Ayrı bir sağa ok elektrik alanını gösterir.",
  param: { label: "Ağırlık / elektrik kuvveti", min: 0, max: 2, step: 0.25, init: 1 },
  draw: ratio => {
    const model = plateTensionAt(ratio);
    const anchor = v(0, 1.75);
    const length = 2.35;
    const bead = v(anchor[0] - model.tensionX * length / model.tension, anchor[1] - model.tensionY * length / model.tension);
    const forceScale = 0.79;
    const tensionTip = v(bead[0] + model.tensionX * forceScale, bead[1] + model.tensionY * forceScale);
    const electricTip = v(bead[0] + forceScale, bead[1]);
    const weightTip = v(bead[0], bead[1] - model.weight * forceScale);
    const els: El[] = [
      seg(v(-0.45, anchor[1]), v(0.22, anchor[1]), { bold: true, tone: "muted" }),
      seg(anchor, bead, { thin: true }),
      vec(v(1.62, 2.52), v(2.74, 2.52), { tone: "c" }),
      txt(v(2.18, 2.62), "E (alan)", "n", { tone: "c", small: true }),
      vec(bead, tensionTip, { tone: "b", bold: true }),
      txt(v(tensionTip[0] - 0.09, tensionTip[1] + 0.26), "T", "n", { tone: "b", bold: true, small: true }),
      vec(bead, electricTip, { tone: "a", bold: true }),
      txt(v(electricTip[0] + 0.08, electricTip[1]), "Fₑ", "e", { tone: "a", bold: true, small: true }),
      ball(bead, 0.17, "warn", "+"),
      ...pad(-0.8, 3.1, 3.95, -2.28),
    ];
    if (ratio > 0) {
      els.push(vec(bead, weightTip, { tone: "warn", bold: true }));
      els.push(txt(v(weightTip[0] + 0.14, weightTip[1] - 0.14), "mg", "e", { tone: "warn", small: true }));
    }
    return { els, readout: [
      `Tₓ = −1 Fₑ, Tᵧ = ${nf(model.tensionY, 2)} Fₑ. Gerilme = ${nf(model.tension, 2)} Fₑ, düşeyle açı ${nf(model.angleFromVertical, 1)}°.`,
      ratio === 0 ? "Ağırlık ihmal edildiğinde, yatay gerilme elektrik kuvvetini dengeler." : "İp sola ve yukarı çeker. Yatay ve düşey kuvvet toplamları sıfırdır.",
    ] };
  },
};
