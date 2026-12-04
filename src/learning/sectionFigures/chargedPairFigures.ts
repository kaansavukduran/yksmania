import { chargedPairAt, chargedPairExampleTitle, chargedPairTitle, chargePairs, chargeTextInMicro, formatPairForce } from "../chargedPairForces";
import { ball, seg, txt, v, vec, type FigureDef } from "./figureKit";

const direction = (force: number) => force > 0 ? "sağa" : "sola";

function draw(distanceCm: number, pair: number, selectable = false) {
  const { chargeK, chargeL, forceK, forceL } = chargedPairAt(pair, distanceCm);
  const halfGap = distanceCm * .0625;
  const marks = [
    { name: "K", x: -halfGap, charge: chargeK, force: forceK },
    { name: "L", x: halfGap, charge: chargeL, force: forceL },
  ];
  return {
    els: [
      ...(selectable ? chargePairs.map(({ label }, pick) =>
        txt(v((pick - 1) * 2.7, 2.23), label, "c", { small: true, bold: pick === pair, pick })
      ) : []),
      seg(v(-halfGap, -.71), v(halfGap, -.71), { tone: "muted", thin: true, dash: true }),
      txt(v(0, -1.19), `${distanceCm} cm`, "c", { small: true, bold: true }),
      ...marks.flatMap(({ name, x, charge, force }, index) => {
        const arrowY = index === 0 ? .94 : .52;
        return [
          ball(v(x, 0), .42, charge > 0 ? "warn" : "b", name),
          txt(v(x, -.48), chargeTextInMicro(charge), "s", { small: true }),
          seg(v(x, .43), v(x, arrowY), { tone: "muted", thin: true }),
          vec(v(x, arrowY), v(x + force * 4.2, arrowY), { tone: "a", bold: true }),
          txt(v(x, 1.36), `${name} üzerindeki`, "c", { small: true }),
        ];
      }),
    ],
    readout: [
      `K ${chargeTextInMicro(chargeK)}. L ${chargeTextInMicro(chargeL)}. Merkezler arası ${distanceCm} cm.`,
      `K üzerindeki kuvvet ${formatPairForce(forceK)} N ${direction(forceK)}. L üzerindeki kuvvet ${formatPairForce(forceL)} N ${direction(forceL)}.`,
    ],
  };
}

export const chargedPairFigures = {
  [chargedPairTitle]: {
    caption: "İşaretleri ve uzaklığı değiştir. Her kuvveti uygulandığı ayrı cisimde oku.",
    alt: "Aynı yatay çizgi üstünde K ve L yükleri. İki ayrı kuvvet oku aynı boyda ve zıt yönde. Uzaklık ile iki yük işareti yazılı.",
    param: { label: "Merkezler arası uzaklık", min: 20, max: 40, init: 20, step: 5, unit: " cm" },
    picks: chargePairs.map(pair => ({ label: pair.label, title: pair.label, detail: [`K ${chargeTextInMicro(pair.chargeK)}, L ${chargeTextInMicro(pair.chargeL)}.`] })),
    draw: (distance, _step, pair) => draw(distance, Math.max(0, pair ?? 0), true),
  },
  [chargedPairExampleTitle]: {
    caption: "Zıt yüklü K ve L’nin kuvvetleri 40 cm’de eşit boyda ve birbirine doğru.",
    alt: "K +2 μC ve L −1 μC. Merkezler arası 40 cm. İki kuvvet okunun yönü birbirine doğru.",
    draw: () => draw(40, 2),
  },
} satisfies Record<string, FigureDef>;
