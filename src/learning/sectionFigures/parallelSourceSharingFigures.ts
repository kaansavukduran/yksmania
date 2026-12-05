import { formatOhmMeasurement as f } from "../ohmFixedResistance";
import { parallelCellEmf, parallelReceiverResistance, parallelSourceSharing, parallelSourceSharingExampleTitle, parallelSourceSharingTitle } from "../parallelSourceSharing";
import { battery, resistor } from "./circuitElements";
import { circle, pt, seg, txt, v, vec, type FigureDef } from "./figureKit";

function draw(count: number, inside: number) {
  const state = parallelSourceSharing(count, inside);
  const left = -4.6;
  const right = 4.6;
  const highestBranch = (count - 1) * 1.72;
  const ampY = highestBranch + 1.14;
  const loadY = highestBranch + 2.36;
  const voltY = -1.98;
  return {
    els: [
      seg(v(left, voltY), v(left, ampY - .36)),
      seg(v(left, ampY + .36), v(left, loadY)),
      seg(v(right, voltY), v(right, loadY)),
      circle(v(left, ampY), .36, { tone: "c" }),
      txt(v(left, ampY), "A", "c", { small: true, bold: true }),
      txt(v(left + .65, ampY), `${f(state.current)} A`, "e", { small: true, bold: true }),
      ...resistor(v(left, loadY), v(right, loadY), `Yük ${parallelReceiverResistance} Ω`),
      vec(v(left + .83, loadY), v(left + 1.64, loadY), { tone: "a", bold: true }),

      seg(v(left, voltY), v(-.36, voltY)),
      seg(v(.36, voltY), v(right, voltY)),
      circle(v(0, voltY), .36, { tone: "c" }),
      txt(v(0, voltY), "V", "c", { small: true, bold: true }),
      txt(v(0, voltY - .79), `${f(state.terminalVoltage)} V`, "c", { small: true, bold: true }),

      ...Array.from({ length: count }, (_, index) => {
        const y = index * 1.72;
        return [
          ...resistor(v(left, y), v(-.12, y), ""),
          ...battery(v(right, y), v(-.12, y), ""),
          txt(v(3.51, y + .60), `${parallelCellEmf} V`, "c", { small: true }),
          txt(v(-2.36, y + .57), `r = ${inside} Ω`, "c", { small: true }),
          txt(v(.51, y + .57), `${f(state.branchCurrent)} A`, "c", { small: true, bold: true }),
          vec(v(1.14, y), v(.47, y), { tone: "a" as const }),
          pt(v(left, y), undefined, "n"), pt(v(right, y), undefined, "n"),
        ];
      }).flat(),
    ],
    readout: [
      `Ana ampermetre ${f(state.current)} A. Pil başına ${f(state.branchCurrent)} A.`,
      `Ortak uç gerilimi ${f(state.terminalVoltage)} V. Eşdeğer iç direnç ${f(state.equivalentInternal)} Ω.`,
    ],
  };
}

export const parallelSourceSharingFigures = {
  [parallelSourceSharingTitle]: {
    caption: "Bir, iki ve üç özdeş pili karşılaştır. Her birinin iç direnci aynı anda değişir.",
    alt: "Aynı iki düğüme bağlı özdeş pil kolları. Üst koldaki ampermetre ana akımı, alttaki voltmetre ortak uç gerilimini gösterir.",
    steps: ["Bir pil", "İki özdeş pil", "Üç özdeş pil"],
    param: { label: "Pil başına iç direnç", unit: " Ω", min: 1, max: 3, step: 1, init: 3 },
    draw: (inside, step) => draw(step + 1, inside),
  },
  [parallelSourceSharingExampleTitle]: {
    caption: "Üç pil birer amper sağlar. Ampermetre 3 A, voltmetre 9 V.",
    alt: "Üç eş pil kolu 1 amper, ana akım 3 amper, ortak uç gerilimi 9 volt.",
    draw: () => draw(3, 3),
  },
} satisfies Record<string, FigureDef>;
