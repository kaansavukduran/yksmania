import { comparisonMass, gravityEnvironments, massBalanceTitle, moonWeightTitle, weightInNewtons } from "../mebiMassWeight";
import { poly, seg, txt, v, vec, type FigureDef } from "./figureKit";

const number = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 1 });

function drawComparison(index: number) {
  const { name, acceleration } = gravityEnvironments[index];
  const weight = weightInNewtons(comparisonMass, acceleration);
  const forceArrowLength = weight * .07;
  const springEnd = 1.2 - forceArrowLength * .41;
  return {
    els: [
      txt(v(-2.4, 3.5), "Eşit kollu terazi", "c", { bold: true }),
      txt(v(2.5, 3.5), "Dinamometre", "c", { bold: true }),
      poly([v(-2.93, -.38), v(-1.87, -.38), v(-2.4, 1.95)], { tone: "ink", fill: "muted" }),
      seg(v(-4.04, 1.95), v(-.76, 1.95), { tone: "ink", bold: true }),
      ...[-3.65, -1.15].flatMap((x) => [
        poly([v(x, 1.95), v(x - .54, .85), v(x + .54, .85)], { tone: "ink", open: true, thin: true }),
        seg(v(x - .54, .85), v(x + .54, .85), { tone: "ink", bold: true }),
        poly([v(x - .4, .86), v(x + .4, .86), v(x + .4, 1.29), v(x - .4, 1.29)], { tone: "b", fill: "b" }),
        txt(v(x, .51), "2 kg", "c", { bold: true }),
      ]),
      seg(v(1.84, 2.62), v(3.16, 2.62), { tone: "ink", bold: true }),
      poly(Array.from({ length: 10 }, (_, i) => v(2.5 + (i === 0 || i === 9 ? 0 : i % 2 ? .33 : -.33), 2.62 + (springEnd - 2.62) * i / 9)), { tone: "ink", open: true }),
      poly([v(2.01, springEnd), v(2.99, springEnd), v(2.99, springEnd - .45), v(2.01, springEnd - .45)], { tone: "b", fill: "b" }),
      vec(v(2.5, springEnd - .49), v(2.5, springEnd - .49 - forceArrowLength), { tone: "c", bold: true }),
      txt(v(3.05, springEnd - .59), `${number.format(weight)} N`, "e", { tone: "c", bold: true }),
    ],
    readout: [
      `${name}: yerel çekim ivmesi yaklaşık ${number.format(acceleration)} m/s².`,
      `Terazinin iki kefesi 2 kg ile dengede. Dinamometre ${number.format(weight)} N okur ve ağırlığın yönü aşağıdır.`,
    ],
  };
}

export const massWeightFigures = {
  [massBalanceTitle]: {
    caption: "Dünya ve Ay arasında ilerle. Solda kefe dengesi, sağda ağırlık oku ve dinamometre okuması gösterilir.",
    alt: "Eşit kollu terazide iki eşit kütle ile dinamometreden asılmış aynı kütle yan yana gösteriliyor.",
    steps: gravityEnvironments.map(({ name }) => name),
    draw: (_value, step) => drawComparison(step),
  },
  [moonWeightTitle]: {
    caption: "Ay’da her iki kefe dengede kalır. Asılı 2 kg cismin ağırlığı 3,2 N’dir.",
    alt: "Ay’da terazinin kefeleri 2 kg ile dengede. Dinamometre 3,2 newton gösteriyor. Ağırlık oku aşağıya dönük.",
    draw: () => drawComparison(1),
  },
} satisfies Record<string, FigureDef>;
