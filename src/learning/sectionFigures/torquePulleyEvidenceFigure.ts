import { ball, circle, poly, seg, txt, v, vec, type El, type FigureDef } from "./figureKit";
import { leftPulleyArm, rightPulleyArm, torquePulleyAt } from "../torquePulleyEvidence";

const positionsPerMeter = 2;
const origin = leftPulleyArm * positionsPerMeter;
const beamEnd = (leftPulleyArm + rightPulleyArm) * positionsPerMeter;

export const torquePulleyFigure: FigureDef = {
  caption: "Çubuk hafif ve makaralar sabittir. Yükü değiştir. Önce ipin nasıl yön değiştirdiğine bak, sonra yalnız çubuğa etki eden kuvvetleri göster.",
  alt: "Desteğin solundaki çubuk ucu alt makaraya, sağ ucu üst makaraya bağlıdır. Sağ uçta ayrıca yük asılıdır. Çubuk üzerindeki kuvvetler ayrı şemada gösterilir.",
  param: { label: "Yükün ağırlığı", min: 20, max: 60, step: 10, init: 40, unit: " N", plain: true },
  steps: ["Makara düzeni", "Çubuğa etkiyen kuvvetler"],
  draw: (weight, step) => {
    const { ropeForce, reaction } = torquePulleyAt(weight);
    const els: El[] = [
      seg(v(0, 0), v(beamEnd, 0), { tone: "ink", bold: true }),
      poly([v(origin - 0.28, -0.8), v(origin + 0.28, -0.8), v(origin, 0)], { fill: "muted", tone: "muted" }),
      ball(v(origin, 0), 0.075, "ink"),
      txt(v(origin, -0.99), "O", "c", { small: true }),
      txt(v(-0.12, 0), "K", "w", { small: true }),
      txt(v(beamEnd + 0.24, 0), "L", "e", { small: true }),
      txt(v(-1.28, -2.06), " ", "c"), txt(v(beamEnd + 1.2, 2.32), " ", "c"),
    ];
    if (step === 0) {
      const radius = 0.29;
      const leftAxis = -radius;
      const rightAxis = beamEnd + radius;
      const lower = -1.24;
      const upper = 1.50;
      const leftTail = leftAxis - radius;
      const rightTail = rightAxis + radius;
      els.push(
        circle(v(leftAxis, lower), radius, { tone: "muted" }),
        circle(v(rightAxis, upper), radius, { tone: "muted" }),
        ball(v(leftAxis, lower), 0.063, "muted"),
        ball(v(rightAxis, upper), 0.063, "muted"),
        seg(v(leftAxis, lower), v(leftAxis, lower - 0.76), { tone: "muted" }),
        seg(v(rightAxis, upper), v(rightAxis, upper + 0.63), { tone: "muted" }),
        seg(v(leftAxis - 0.37, lower - 0.76), v(leftAxis + 0.37, lower - 0.76), { tone: "muted" }),
        seg(v(rightAxis - 0.37, upper + 0.63), v(rightAxis + 0.37, upper + 0.63), { tone: "muted" }),
        seg(v(0, 0), v(0, lower), { tone: "a" }),
        seg(v(leftTail, lower), v(leftTail, -0.48), { tone: "a" }),
        seg(v(beamEnd, 0), v(beamEnd, upper), { tone: "a" }),
        seg(v(rightTail, upper), v(rightTail, 0.75), { tone: "a" }),
        vec(v(leftTail, -0.48), v(leftTail, 0.12), { tone: "a", bold: true }),
        vec(v(rightTail, 0.75), v(rightTail, 0.22), { tone: "a", bold: true }),
        txt(v(leftTail - 0.18, -0.33), "F", "w", { tone: "a", small: true }),
        txt(v(rightTail + 0.2, 0.58), "F", "e", { tone: "a", small: true }),
        seg(v(beamEnd, 0), v(beamEnd, -0.85), { tone: "warn" }),
        ball(v(beamEnd, -1.01), 0.16, "warn"),
        txt(v(beamEnd - 0.20, -1.01), "G", "w", { tone: "warn", small: true }),
      );
      return { els, readout: ["Sol uçtaki ip alt makaraya, sağ uçtaki ip üst makaraya gider. Yük sağ uçtan aşağı sarkar."] };
    }
    const forceScale = 0.028;
    const forceLength = ropeForce * forceScale;
    const weightLength = weight * forceScale;
    els.push(
      vec(v(0, 0), v(0, -forceLength), { tone: "a", bold: true }),
      vec(v(beamEnd, 0), v(beamEnd, forceLength), { tone: "a", bold: true }),
      vec(v(beamEnd, 0), v(beamEnd, -weightLength), { tone: "warn", bold: true }),
      vec(v(origin, 0), v(origin, reaction * forceScale), { tone: "b", bold: true }),
      txt(v(-0.19, -forceLength * 0.6), "F", "w", { small: true, tone: "a" }),
      txt(v(beamEnd + 0.17, forceLength * 0.65), "F", "e", { small: true, tone: "a" }),
      txt(v(beamEnd + 0.17, -weightLength * 0.65), "G", "e", { small: true, tone: "warn" }),
      txt(v(origin, reaction * forceScale + 0.28), "N", "c", { small: true, tone: "b" }),
      txt(v(origin / 2, 0.26), "0,5 m", "c", { small: true, tone: "muted" }),
      txt(v((origin + beamEnd) / 2, 0.26), "1,5 m", "c", { small: true, tone: "muted" }),
    );
    const forceLabel = String(ropeForce).replace(".", ",");
    return {
      els,
      readout: [
        `O’ya göre 0,5F + 1,5F = 1,5·${weight}. Her ipte ${forceLabel} N.`,
        `Düşey toplam N − F + F − ${weight} = 0. Destek tepkisi ${reaction} N yukarı.`,
      ],
    };
  },
};
