import { comparedSolutions, comparisonSolutionMass, soluteUnitMass } from "../mebiComparedSolutions";
import { ball, poly, txt, v, type El, type FigureDef } from "./figureKit";
import { pad } from "./physicsFigures058Kit";

export const mebiComparedSolutionsFigure: FigureDef = {
  caption: "Üç örnekte de 120 g çözelti var. Her nokta 6 g çözüneni temsil eder. Kap çizgileri hacim göstermez.",
  alt: "I, II, III kaplarında bir, iki, üç çözünen işareti. Altlarında kütlece yüzde 5, 10, 15 yazar.",
  steps: comparedSolutions.map(({ label }) => `${label}. kap`),
  draw: (_value, step) => {
    const els: El[] = [...pad(-0.4, 3.1, 8.6, -0.35)];
    comparedSolutions.forEach(({ label, units, fraction }, index) => {
      const x = index * 2.85;
      const active = index === step;
      els.push(poly([v(x, 1.97), v(x + 0.29, 0.75), v(x + 2.01, 0.75), v(x + 2.3, 1.97)], { open: true, tone: active ? "a" : "muted", bold: active }));
      els.push(txt(v(x + 1.15, 2.28), label, "n", { small: true, bold: active }));
      for (let i = 0; i < units; i++) {
        els.push(ball(v(x + 1.15 + (i - (units - 1) / 2) * 0.49, 1.25 + (i % 2) * 0.33), 0.16, "b"));
      }
      els.push(txt(v(x + 1.15, 0.5), `%${fraction}`, "s", { small: true, bold: active }));
    });
    const { solute, units, fraction } = comparedSolutions[step];
    return { els, readout: [`${units} × ${soluteUnitMass} g = ${solute} g. ${solute} / ${comparisonSolutionMass} × 100 = %${fraction}.`, "II, I’e göre derişik. III’e göre seyreltik." ] };
  },
};
