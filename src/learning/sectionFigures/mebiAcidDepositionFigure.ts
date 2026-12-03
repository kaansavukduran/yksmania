import { depositionPaths } from "../mebiAcidDeposition";
import { txt, v, vec, type El, type FigureDef } from "./figureKit";
import { box, pad } from "./physicsFigures058Kit";

export const mebiAcidDepositionFigure: FigureDef = {
  caption: "Başlangıç gazını seç. Dönüşen türü ve yüzeye ulaşma yolunu ayrı oku.",
  alt: "Solda başlangıç gazı. Ok ortadaki dönüşüm ürününe gider. Sağda yağışla ve kuru birikimle yüzeye ulaşan iki yol görülür. Karbon dioksit adımında temiz yağış dengesi ayrı gösterilir.",
  steps: depositionPaths.map(({ formula }) => formula),
  draw: (_value, step) => {
    const path = depositionPaths[step];
    const cleanRain = path.formula === "CO₂";
    const els: El[] = [
      box(0, 1.07, 1.67, 2.05, "b"), box(2.10, 1.07, 4.44, 2.05, "c"),
      txt(v(0.83, 1.56), path.formula, "c", { bold: true }),
      txt(v(3.27, 1.56), path.figureProduct, "c", { small: true, bold: true }),
      vec(v(1.70, 1.56), v(2.07, 1.56), { tone: "ink" }),
    ];
    if (cleanRain) {
      els.push(box(5.1, 1.07, 7.2, 2.05, "a"), txt(v(6.15, 1.56), "Temiz yağış", "c", { small: true }),
        vec(v(4.49, 1.56), v(5.03, 1.56), { tone: "ink" }));
    } else {
      els.push(box(5.1, 1.84, 7.20, 2.50, "a"), txt(v(6.15, 2.17), "Yağışla birikim", "c", { small: true }),
        box(5.1, 0.61, 7.2, 1.27, "warn"), txt(v(6.15, 0.94), "Kuru birikim", "c", { small: true }),
        vec(v(4.49, 1.75), v(5.03, 2.15), { tone: "ink" }), vec(v(4.49, 1.37), v(5.03, 0.95), { tone: "ink" }));
    }
    els.push(txt(v(0.83, 2.32), "Başlangıç", "n", { small: true }), txt(v(3.27, 2.32), "Dönüşüm", "n", { small: true }));
    els.push(...pad(-0.45, 3.25, 7.65, 0.20));
    return { els, readout: [path.origin + ". " + path.outcome] };
  },
};
