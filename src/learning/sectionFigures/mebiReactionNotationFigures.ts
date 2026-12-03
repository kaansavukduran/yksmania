import { phaseReadings, protonTransfers } from "../mebiReactionNotation";
import { txt, v, vec, type FigureDef } from "./figureKit";
import { box, pad } from "./physicsFigures058Kit";

export const mebiReactionPhaseFigure: FigureDef = {
  caption: "Suyun ürün hâlini değiştir. Atom sayıları aynı kalırken gaz hesabındaki türleri karşılaştır.",
  alt: "Solda gaz hâlinde metan ve oksijen. Sağda gaz hâlinde karbon dioksit ve seçime göre gaz veya sıvı su. Altta faz sayısı yazılıdır.",
  steps: phaseReadings.map(({ label }) => label),
  draw: (_value, step) => {
    const { water, phases, note } = phaseReadings[step];
    return {
      els: [
        box(0, 0, 3.25, 1.85, "b"), box(4.65, 0, 7.9, 1.85, "a"),
        txt(v(1.62, 1.24), "CH₄(g)", "c", { bold: true, small: true }),
        txt(v(1.62, 0.61), "2 O₂(g)", "c", { small: true }),
        vec(v(3.38, 0.92), v(4.52, 0.92), { tone: "ink" }),
        txt(v(6.28, 1.24), "CO₂(g)", "c", { small: true }),
        txt(v(6.28, 0.61), water, "c", { bold: true, small: true }),
        txt(v(3.95, -0.24), phases, "s", { small: true, bold: true }),
        ...pad(-0.45, 2.32, 8.35, -1.05),
      ],
      readout: [note, "İki tarafta da C = 1, H = 4, O = 4."],
    };
  },
};

export const mebiProtonTransferFigure: FigureDef = {
  caption: "Protonun hangi taraftan nereye aktarıldığını izle. Ürünleri iki örnekte ayrı oku.",
  alt: "Solda proton veren asit, sağda proton alan baz. Ok soldan sağa gider. Altta sulu örneğin su, diğer örneğin tuz ürünü görünür.",
  steps: protonTransfers.map(({ label }) => label),
  draw: (_value, step) => {
    const { acid, base, products, note } = protonTransfers[step];
    return {
      els: [
        box(0, 0, 2.5, 0.97, "warn"), box(5.1, 0, 7.6, 0.97, "b"),
        txt(v(1.25, 0.48), acid, "c", { small: true, bold: true }),
        txt(v(6.35, 0.48), base, "c", { small: true, bold: true }),
        vec(v(2.64, 0.48), v(4.94, 0.48), { tone: "a" }),
        txt(v(3.8, 0.75), "H⁺ aktarımı", "n", { small: true }),
        txt(v(3.8, -0.3), `Ürün: ${products}`, "s", { small: true, bold: true }),
        ...pad(-0.45, 1.72, 8.05, -1.04),
      ],
      readout: [note],
    };
  },
};
