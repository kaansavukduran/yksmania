import { etheneReadings, yieldComparison } from "../mebiStructureYield";
import { hbars } from "./chemistryFigures060Kit";
import { ball, seg, txt, v, type El, type FigureDef } from "./figureKit";
import { pad } from "./physicsFigures058Kit";

export const mebiEtheneStructureFigure: FigureDef = {
  caption: "Etenin en küçük oranından gerçek atom sayısına ve bağ çizimine geç.",
  alt: "Üç adımda CH₂ en sade oranı, C₂H₄ gerçek atom sayısı ve iki C arasında çift bağla açılan dört C–H tek bağı görülür.",
  steps: etheneReadings.map(({ label }) => label),
  draw: (_value, step) => {
    const { formula, note } = etheneReadings[step];
    const els: El[] = [txt(v(3, 2.04), formula, "n", { bold: true }), ...pad(-0.35, 2.65, 6.35, -1.7)];
    if (step < 2) {
      for (let column = 0; column <= step; column++) {
        const x = step === 0 ? 3 : 1.65 + 2.7 * column;
        els.push(ball(v(x, 1.04), 0.37, "muted", "C"));
        for (const dx of [-0.4, 0.4]) els.push(ball(v(x + dx, 0), 0.29, "b", "H"));
      }
      els.push(txt(v(3, -0.73), step === 0 ? "C : H = 1 : 2" : "2 C ve 4 H", "s", { small: true }));
    } else {
      for (const y of [-0.13, 0.13]) els.push(seg(v(2.08, y), v(3.92, y), { tone: "ink", bold: true }));
      for (const [cx, hx, sx] of [[1.72, 0.8, 1], [4.28, 5.2, -1]] as const) {
        for (const direction of [-1, 1]) {
          els.push(seg(v(cx - sx * 0.27, direction * 0.27), v(hx + sx * 0.18, direction * 0.92), { tone: "ink" }));
          els.push(ball(v(hx, direction * 1.15), 0.30, "b", "H"));
        }
        els.push(ball(v(cx, 0), 0.4, "muted", "C"));
      }
    }
    return { els, readout: [note] };
  },
};

export const mebiYieldLossFigure: FigureDef = {
  caption: "İki deneyde de son ürün 70 g. Oluşan ürün miktarını ve ayırma kaybını kıyasla.",
  alt: "Kuramsal, oluşan ve ayrılan ürün kütlelerini aynı ölçekte gösteren üç çubuk. Oluşan ürün 70 veya 100 g, ayrılan ürün iki durumda 70 g’dır.",
  steps: yieldComparison.map(({ label }) => label),
  draw: (_value, step) => {
    const { theoretical, generated, collected, cause } = yieldComparison[step];
    const rate = 100 * collected / theoretical;
    return {
      els: [
        ...hbars([
          { label: "Kuramsal", value: theoretical, tone: "muted", text: `${theoretical} g` },
          { label: "Oluşan", value: generated, tone: "b", text: `${generated} g` },
          { label: "Ayrılan", value: collected, tone: "a", text: `${collected} g` },
        ], { x0: 1.9, y0: 2.35, w: 4.65, max: theoretical }),
        ...pad(-0.55, 2.98, 7.95, -0.11),
      ],
      readout: [cause, `${collected} / ${theoretical} × 100 = %${rate}.`],
    };
  },
};
