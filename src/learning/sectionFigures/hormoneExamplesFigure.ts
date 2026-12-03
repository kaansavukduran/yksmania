import { hormoneExamples } from "../auxinExperimentEvidence";
import { C, L, PL, S, lead, mk } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

const positions = {
  root: [145, 229],
  stem: [145, 138],
  bud: [162, 81],
  leaf: [104, 111],
  fruit: [201, 164],
} as const;

export const hormoneExamplesFigure = mk({
  alt: "Kökü, gövdesi, tomurcuğu, yaprağı ve meyvesi çizilmiş bitki. Her adımda bir bitki hormonuna ait belirli bir doku ve örnek yanıt işaretlenir.",
  caption: "Beş hormon için örnek birer hedef ve ölçülen yanıt. Model ölçekli değildir.",
  h: 270,
  steps: hormoneExamples.map(example => example.name),
  draw: (_value, step) => {
    const { tissue, target, readout } = hormoneExamples[step];
    const [x, y] = positions[tissue];
    const els: El[] = [
      L(40, 197, 245, 197, { tone: "muted" }),
      L(145, 197, 145, 56, { tone: "c", bold: true }),
      PL([[145,197],[144,221],[136,252]], { tone: "c", bold: true }),
      PL([[143,222],[108,235],[76,247]], { tone: "c" }),
      PL([[144,220],[174,231],[205,245]], { tone: "c" }),
      S([[146,133],[130,106],[103,97],[74,104],[93,124],[120,137]], { tone: "c", fill: "c" }),
      S([[145,96],[154,78],[177,65],[189,66],[175,81],[160,94]], { tone: "c", fill: "c" }),
      L(145, 131, 198, 147, { tone: "c" }),
      C(201, 164, 14, { tone: "warn", fill: "warn" }),
      C(x, y, 13, { tone: "b", bold: true }),
      ...lead(x, y, 262, y, target, "b", true),
    ];
    return { els, readout: [readout] };
  },
});
