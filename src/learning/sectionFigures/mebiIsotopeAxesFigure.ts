import { isotopeAxesCases } from "../mebiIsotopeAxes";
import { ball, seg, txt, v, vec, type El, type FigureDef } from "./figureKit";

export const isotopeAxesFigure: FigureDef = {
  caption: "İleri ile yatay ekseni oku. Kütle numarası A, nötron sayısı n. Düşey Z, proton sayısı. Her eksen çifti kendi sayı aralığından başlar.",
  alt: "Beş grafikte iki tanecik karşılaştırılır. Düşey eksen her zaman proton sayısıdır. Yatay eksen kütle numarası veya nötron sayısıdır. Noktalar tanecik sembolleriyle etiketlenir ve aralarındaki çizgiye göre eşit kalan sayı okunur.",
  steps: isotopeAxesCases.map(({ label }) => label),
  draw: (_value, step) => {
    const { axis, pair, evidence } = isotopeAxesCases[step];
    const xValue = (atom: (typeof pair)[number]) => axis === "A" ? atom.mass : atom.mass - atom.protons;
    const xStart = Math.min(...pair.map(xValue)) - 1;
    const yStart = Math.min(...pair.map(({ protons }) => protons)) - 1;
    const x = (value: number) => 1.05 * (value - xStart);
    const y = (value: number) => 0.95 * (value - yStart);
    const point = (atom: (typeof pair)[number]) => v(x(xValue(atom)), y(atom.protons));
    const xLabel = axis === "A" ? "A · kütle numarası" : "n · nötron sayısı";
    const els: El[] = [
      vec(v(0, 0), v(4.3, 0), { tone: "ink", thin: true }),
      vec(v(0, 0), v(0, 2.95), { tone: "ink", thin: true }),
      txt(v(0, 3.3), "Z · proton sayısı", "e", { small: true, bold: true }),
      txt(v(4.35, -0.8), xLabel, "w", { small: true, bold: true }),
    ];
    for (let tick = xStart; tick <= xStart + 3; tick++) {
      els.push(seg(v(x(tick), -0.07), v(x(tick), 0.07), { tone: "ink", thin: true }));
      els.push(txt(v(x(tick), -0.3), String(tick), "c", { small: true }));
    }
    for (let tick = yStart; tick <= yStart + 2; tick++) {
      els.push(seg(v(-0.07, y(tick)), v(0.07, y(tick)), { tone: "ink", thin: true }));
      if (tick > yStart) els.push(txt(v(-0.24, y(tick)), String(tick), "w", { small: true }));
    }
    els.push(seg(point(pair[0]), point(pair[1]), { tone: "a", dash: true, bold: true }));
    for (const atom of pair) {
      const [px, py] = point(atom);
      els.push(ball(v(px, py), 0.115, "b"));
      els.push(txt(v(px + 0.2, py + 0.19), atom.label, "e", { bold: true }));
    }
    els.push(txt(v(-0.65, -1.03), " ", "c"), txt(v(4.6, 3.57), " ", "c"));
    return { els, readout: [evidence, `Noktalar ${pair.map(atom => `${atom.label} (${xValue(atom)}, ${atom.protons})`).join(" ve ")}. Önce yatay, sonra düşey değer.`] };
  },
};
