import { flowerDistributions } from "../flowerDistribution";
import { B, L, T, mk } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

export const flowerDistributionFigure = mk({
  caption: "İki evciklilik modeli. Dikey dal çizgisi bir bireyi temsil eder. Çiçeklerin hangi dala bağlandığını izle.",
  alt: "İlk adımda erkek ve dişi çiçek aynı bireye bağlı. İkinci adımda erkek çiçek bir, dişi çiçek ayrı bir bireyin dalına bağlı.",
  h: 315,
  steps: flowerDistributions.map(entry => entry.title),
  draw: (_value, index) => {
    const selected = flowerDistributions[index];
    const els: El[] = [];
    selected.individuals.forEach((flowers, plant) => {
      const x = selected.individuals.length === 1 ? 266 : 140 + plant * 253;
      els.push(L(x, 128, x, 244, { tone: "a", bold: true }), L(x - 58, 244, x + 58, 244, { tone: "a" }));
      els.push(T(x, 278, `Birey ${plant + 1}`, "c", { tone: "a", bold: true }));
      flowers.forEach((sex, order) => {
        const cx = flowers.length === 1 ? x : x + (order === 0 ? -122 : 122);
        const male = sex === "male";
        els.push(L(x, 180, cx, 123, { tone: "a", bold: true }));
        els.push(...B(cx, 92, male ? "Erkek çiçek" : "Dişi çiçek", { tone: male ? "c" : "b", fill: male ? "c" : "b", w: 160, h: 58, bold: true }));
      });
    });
    return { els, readout: [selected.detail] };
  },
});
