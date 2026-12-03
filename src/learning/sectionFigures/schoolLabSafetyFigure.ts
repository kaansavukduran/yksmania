import { labSafetyStages } from "../schoolLabSafety";
import { txt, v, vec, type El, type FigureDef } from "./figureKit";
import { box, pad } from "./physicsFigures058Kit";

export const labSafetyStagesFigure: FigureDef = {
  caption: "Bir çalışma aşamasını aç. Etiketi, aracı ve acil durumda haber vereceğin kişiyi ne zaman kontrol edeceğini oku.",
  alt: "Oklarla bağlanan hazırlan, kontrol et, haber ver ve toparla kutuları. Seçilen aşamanın ilk eylemi altında gösterilir.",
  steps: labSafetyStages.map(({ stage }) => stage),
  draw: (_value, step) => {
    const { marker, action, reasons } = labSafetyStages[step];
    const elements: El[] = [];
    const positions = [0, 1.9, 3.8, 5.7];
    labSafetyStages.forEach(({ short }, index) => {
      const x = positions[index];
      elements.push(box(x, 1.67, x + 1.64, 2.43, step === index ? "a" : "muted"));
      elements.push(txt(v(x + 0.82, 2.05), short, "c", { small: true, bold: step === index }));
      if (index < positions.length - 1) {
        elements.push(vec(v(x + 1.67, 2.05), v(x + 1.86, 2.05), { tone: "ink", thin: true }));
      }
    });
    elements.push(txt(v(3.67, 0.83), marker, "c", { bold: true, small: true }));
    elements.push(...pad(-0.28, 2.94, 7.62, 0.36));
    return { els: elements, readout: [action, reasons] };
  },
};
