import { formatOhmMeasurement as f } from "../ohmFixedResistance";
import { parallelCellRuntime, parallelCellRuntimeExampleTitle, parallelCellRuntimeTitle, parallelRuntimeModes, runtimeCellVoltage, runtimeLoadResistance } from "../parallelCellRuntime";
import { battery, resistor } from "./circuitElements";
import { circle, pt, seg, txt, v, vec, type FigureDef } from "./figureKit";

function draw(mode: number, capacity: number) {
  const state = parallelCellRuntime(mode, capacity);
  const left = -3.82;
  const right = 3.82;
  const load = (state.branches - 1) * 1.48 + 1.68;
  const meter = -1.62;
  return {
    els: [
      seg(v(left, meter), v(left, load)),
      seg(v(right, meter), v(right, load)),
      ...resistor(v(left, load), v(right, load), `Yük ${runtimeLoadResistance} Ω`),
      vec(v(left + .96, load), v(left + 1.66, load), { tone: "a", bold: true }),
      txt(v(2.7, load + .53), `${state.current} A`, "c", { small: true, bold: true }),

      seg(v(left, meter), v(-.34, meter)),
      seg(v(.34, meter), v(right, meter)),
      circle(v(0, meter), .34, { tone: "c" }),
      txt(v(0, meter), "V", "c", { small: true, bold: true }),
      txt(v(0, meter - .71), `${runtimeCellVoltage} V`, "c", { small: true, bold: true }),

      ...Array.from({ length: state.branches }, (_, index) => {
        const y = index * 1.48;
        const active = index < state.active;
        return [
          ...battery(v(right, y), v(-.64, y), ""),
          ...(active ? [
            seg(v(left, y), v(-.64, y)),
            vec(v(-1.46, y), v(-2.17, y), { tone: "a" as const }),
          ] : [
            seg(v(left, y), v(-2.76, y)),
            seg(v(-2.76, y), v(-2.12, y + .37)),
            seg(v(-1.86, y), v(-.64, y)),
          ]),
          txt(v(-2.10, y + .58), `${active ? f(state.perActiveCell) : "0"} A`, "c", { small: true, bold: true }),
          pt(v(left, y), undefined, "n"), pt(v(right, y), undefined, "n"),
        ];
      }).flat(),
    ],
    readout: [
      `Ana akım ${state.current} A. Etkin pil başına ${f(state.perActiveCell)} A. ${state.active} etkin kol.`,
      `${f(capacity)} Ah’lik pil için ideal süre ${f(state.hours)} saat.`,
    ],
  };
}

export const parallelCellRuntimeFigures = {
  [parallelCellRuntimeTitle]: {
    caption: "Üç pil, dört pil ve açık kolu karşılaştır. Yükte 3 A kalırken her pilin payını izle.",
    alt: "Üç veya dört özdeş paralel pil, üstte ortak yük, altta voltmetre. Dördüncü kol açıldığında taşıdığı akım sıfır olarak işaretlenir.",
    steps: parallelRuntimeModes.map(({ name }) => name),
    param: { label: "Her pilin kapasitesi", unit: " Ah", min: 1, max: 3, step: .5, init: 1.5 },
    draw: (capacity, step) => draw(step, capacity),
  },
  [parallelCellRuntimeExampleTitle]: {
    caption: "Dördüncü kol 0 A. Kalan üç kol birer amper verir.",
    alt: "Dört pilin üçü bağlı. Üst pilin kolu açık. Yükün gerilimi 12 volt, ana akımı 3 amper.",
    draw: () => draw(2, 1.5),
  },
} satisfies Record<string, FigureDef>;
