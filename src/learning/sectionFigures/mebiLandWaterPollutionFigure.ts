import { pollutionPaths } from "../mebiLandWaterPollution";
import { txt, v, vec, type El, type FigureDef } from "./figureKit";
import { box, pad } from "./physicsFigures058Kit";

export const mebiLandWaterPollutionFigure: FigureDef = {
  caption: "Atığı seç. Orta kutuda örnek taşınma yolunu, sağda ulaşabildiği ortamı oku.",
  alt: "Üç kutuda soldan sağa atık türü, taşınma yolu ve su ya da toprak ortamı gösterilir. İleri düğmesi altı farklı örneği sırayla açar.",
  steps: pollutionPaths.map(({ label }) => label),
  draw: (_value, step) => {
    const row = pollutionPaths[step];
    const els: El[] = [
      box(0, 0, 2.05, 0.95, "warn"), box(2.6, 0, 4.72, 0.95, "b"), box(5.29, 0, 7.25, 0.95, "a"),
      vec(v(2.10, 0.47), v(2.52, 0.47), { tone: "ink" }), vec(v(4.78, 0.47), v(5.21, 0.47), { tone: "ink" }),
      txt(v(1.03, 0.48), row.label, "c", { small: true, bold: true }),
      txt(v(3.66, 0.48), row.route, "c", { small: true }),
      txt(v(6.28, 0.48), row.destination, "c", { small: true, bold: true }),
      txt(v(1.03, 1.25), "Atık", "n", { small: true }),
      txt(v(3.66, 1.25), "Taşınma", "n", { small: true }),
      txt(v(6.28, 1.25), "Ortam", "n", { small: true }),
      ...pad(-0.42, 1.90, 7.63, -0.45),
    ];
    return { els, readout: [row.effect, row.prevention] };
  },
};
