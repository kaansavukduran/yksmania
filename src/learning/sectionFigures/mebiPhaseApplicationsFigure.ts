import { phaseApplications } from "../mebiPhaseApplications";
import { circle, poly, txt, v, vec, type El, type FigureDef } from "./figureKit";

type State = typeof phaseApplications[number]["initialState" | "finalState"];
const dispersed = [[0.36, 0.42], [1.2, 0.36], [1.92, 0.52], [0.66, 1.05], [1.51, 1.16], [1.99, 1.55], [0.27, 1.54], [1.1, 1.7]];
const clustered = [[0.3, 0.35], [0.81, 0.38], [1.37, 0.32], [1.92, 0.36], [0.42, 0.7], [1, 0.72], [1.53, 0.66], [2, 0.7]];
const mixed = [...clustered.slice(0, 5), ...dispersed.slice(-3)];
const positions = { gas: dispersed, liquid: clustered, mixed };

function vessel(x: number, state: State): El[] {
  return [
    poly([v(x, 0), v(x + 2.24, 0), v(x + 2.24, 1.99), v(x, 1.99)], { tone: "muted", thin: true }),
    ...positions[state].map(([dx, y], index) => {
      const tone = state === "gas" || (state === "mixed" && index >= 5) ? "a" : "b";
      return circle(v(x + dx, y), 0.105, { tone, fill: tone });
    }),
  ];
}

export const mebiPhaseApplicationsFigure: FigureDef = {
  caption: "Bir kullanım alanı seç. Soldaki ve sağdaki tanecik yerleşimi hangi yönde faz değiştiğini gösterir. Çizim bir düzenek veya molekül ölçeği değildir.",
  alt: "Solda başlangıç durumu, sağda son durum. Aradaki ok seçilen uygulamada sıvılaşmayı veya gazın genişleme ve buharlaşmasını gösteriyor.",
  steps: phaseApplications.map(({ label }) => label),
  draw: (_value, step) => {
    const item = phaseApplications[step];
    return {
      els: [
        ...vessel(0, item.initialState), ...vessel(4.65, item.finalState),
        vec(v(2.62, 0.96), v(4.26, 0.96), { tone: "c" }),
        txt(v(1.12, 2.45), "Başlangıç", "c", { small: true, bold: true }),
        txt(v(5.77, 2.45), "Son durum", "c", { small: true, bold: true }),
        txt(v(3.44, -0.5), item.process, "c", { small: true, bold: true }),
      ],
      readout: [`${item.label} · ${item.initial} → ${item.final}.`, item.detail],
    };
  },
};
