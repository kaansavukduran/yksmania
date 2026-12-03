import { ang, ball, poly, seg, txt, v, vec, type El, type FigureDef } from "./figureKit";
import { nf } from "./physicsFigures058Kit";
import { inclinedBeamForceArm, inclinedBeamWeight, inclinedBeamWeightArm, torqueInclineAt } from "../torqueInclineEvidence";

export const torqueInclineFigure: FigureDef = {
  caption: "Üstteki eğik oku ve bileşenlerini izle. Açıyı değiştirirken çubuğun uzunlukları ile ağırlığı sabit tut.",
  alt: "Yatay çubuk, solda O desteği ve ortada aşağı ağırlık. Sağ uçta eğik çekişin sağa ve yukarı bileşeni. O’da sola ve yukarı destek tepkileri.",
  param: { label: "Kuvvetin yatayla açısı", min: 15, max: 75, step: 15, init: 30, unit: "°", plain: true },
  draw: (degrees) => {
    const { force, forceRight, forceUp, reactionLeft, reactionUp } = torqueInclineAt(degrees);
    const positionScale = 2;
    const forceScale = 0.04;
    const support = v(0, 0);
    const tip = v(inclinedBeamForceArm * positionScale, 0);
    const center = v(inclinedBeamWeightArm * positionScale, 0);
    const horizontal = v(tip[0] + forceRight * forceScale, 0);
    const vertical = v(tip[0], forceUp * forceScale);
    const diagonal = v(horizontal[0], vertical[1]);
    const els: El[] = [
      seg(v(-1, 0), tip, { tone: "ink", bold: true }),
      poly([v(-0.42, -0.72), support, v(0.42, -0.72)], { fill: "muted", tone: "muted" }),
      ball(support, 0.08, "ink"),
      txt(v(0, -0.96), "O", "c", { small: true }),
      vec(support, v(-reactionLeft * forceScale, 0), { tone: "b", bold: true }),
      vec(support, v(0, reactionUp * forceScale), { tone: "b", bold: true }),
      txt(v(-0.76, -0.52), "Nₓ", "w", { small: true, tone: "b" }),
      txt(v(0, reactionUp * forceScale + 0.28), "Nᵧ", "c", { small: true, tone: "b" }),
      vec(center, v(center[0], -inclinedBeamWeight * forceScale), { tone: "warn", bold: true }),
      txt(v(center[0] - 0.16, -0.85), "G", "w", { small: true, tone: "warn" }),
      seg(vertical, diagonal, { tone: "muted", dash: true, thin: true }),
      seg(horizontal, diagonal, { tone: "muted", dash: true, thin: true }),
      vec(tip, horizontal, { tone: "b" }),
      vec(tip, vertical, { tone: "b" }),
      vec(tip, diagonal, { tone: "a", bold: true }),
      ang(tip, v(tip[0] + 1, 0), diagonal, undefined, { tone: "a", r: 18 }),
      txt(v(diagonal[0] + 0.27, diagonal[1] + 0.31), "F", "e", { small: true, tone: "a" }),
      txt(v(tip[0] + 0.57, -0.38), "Fₓ", "c", { small: true, tone: "b" }),
      txt(v(tip[0] - 0.21, vertical[1] + 0.26), "Fᵧ", "w", { small: true, tone: "b" }),
      txt(v(center[0] / 2, 0.31), "1 m", "c", { small: true }),
      seg(v(0, -1.93), v(tip[0], -1.93), { tone: "muted", thin: true }),
      txt(v(tip[0] / 2, -2.13), "2,5 m", "c", { small: true }),
      txt(v(-2.89, 1.61), " ", "c"), txt(v(8.12, -2.40), " ", "c"),
    ];
    return {
      els,
      readout: [
        `Fᵧ = ${forceUp} N. F = ${nf(force, 1)} N, Fₓ = ${nf(forceRight, 1)} N sağa.`,
        `Destek ${nf(reactionLeft, 1)} N sola ve ${reactionUp} N yukarı kuvvet uygular.`,
      ],
    };
  },
};
