import { courseEnergyCue, energyProcesses } from "../mebiBondEnergy";
import { ball, poly, seg, txt, v, vec, type El, type FigureDef, type Tone } from "./figureKit";

const barLength = (energy: number) => energy / 70;
const water = (x: number, y: number): El[] => {
  const oxygen = v(x, y);
  const left = v(x - 0.51, y - 0.49);
  const right = v(x + 0.51, y - 0.49);
  return [seg(oxygen, left), seg(oxygen, right), ball(oxygen, 0.26, "warn", "O"), ball(left, 0.18, "muted", "H"), ball(right, 0.18, "muted", "H")];
};

export const mebiBondEnergyFigure: FigureDef = {
  caption: "Adımlarda önce taneciğin formülünü, sonra enerji çubuğunu oku. İşaret yaklaşık 40 kJ/mol’ü gösterir. Her iki örneğin çubuğu işareti geçer.",
  alt: "Her adımda önce ve sonra taneciklerinin çizimi, altta 40 kJ/mol işaretli enerji çubuğu var. Su molekülü buharlaşmada aynı kalır. H₂ ayrışınca iki H atomuna dönüşür.",
  steps: energyProcesses.map(({ name }) => name),
  draw: (_value, step) => {
    const process = energyProcesses[step];
    const tone: Tone = process.identityChanges ? "b" : "c";
    const els: El[] = [
      txt(v(1.3, 3.1), "Başlangıç", "c", { small: true, bold: true }),
      txt(v(5.7, 3.1), "Son durum", "c", { small: true, bold: true }),
      vec(v(3.05, 2), v(4, 2), { tone: "ink", thin: true }),
      seg(v(0, 0.5), v(barLength(470), 0.5), { tone: "muted", thin: true }),
      poly([v(0, 0.52), v(barLength(process.energy), 0.52), v(barLength(process.energy), 0.86), v(0, 0.86)], { tone, fill: tone }),
      seg(v(barLength(courseEnergyCue), 0.32), v(barLength(courseEnergyCue), 1.07), { tone: "warn", dash: true }),
      txt(v(0, 0.3), "0", "w", { small: true }),
      txt(v(barLength(courseEnergyCue), 0.05), "40", "c", { small: true }),
      txt(v(6.75, 0.07), "Enerji (kJ/mol)", "w", { small: true }),
    ];
    if (process.identityChanges) {
      els.push(seg(v(0.98, 2), v(1.62, 2), { bold: true }), ball(v(0.98, 2), 0.22, "b", "H"), ball(v(1.62, 2), 0.22, "b", "H"));
      els.push(ball(v(5.14, 2), 0.22, "b", "H"), ball(v(6.25, 2), 0.22, "b", "H"));
    } else {
      els.push(...water(0.72, 2.05), ...water(1.99, 2.05), seg(v(1.31, 1.53), v(1.79, 1.92), { tone: "c", dash: true }));
      els.push(...water(4.83, 2.4), ...water(6.5, 1.87));
    }
    return { els, readout: [`${process.reaction} · yaklaşık ${process.energy} kJ/mol.`, process.detail] };
  },
};
