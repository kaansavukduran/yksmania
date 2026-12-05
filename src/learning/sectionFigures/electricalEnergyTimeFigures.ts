import { electricalEnergyTime, electricalEnergyTimeExampleTitle, electricalEnergyTimeTitle, energyModelResistances, energyModelVoltage } from "../electricalEnergyTime";
import { battery, resistor } from "./circuitElements";
import { pt, seg, txt, v, vec, type FigureDef } from "./figureKit";

function draw(resistance: number, seconds: number) {
  const state = electricalEnergyTime(resistance, seconds);
  const xStart = -3.27;
  const yStart = -3.91;
  const x = (time: number) => xStart + .94 * time;
  const y = (energy: number) => yStart + energy / 90;
  return {
    els: [
      ...resistor(v(-3.38, 4.9), v(3.38, 4.9), `${resistance} Ω`),
      seg(v(-3.38, 4.9), v(-3.38, 3.31)),
      seg(v(3.38, 4.9), v(3.38, 3.31)),
      ...battery(v(3.38, 3.31), v(-3.38, 3.31), `${energyModelVoltage} V`),
      vec(v(-2.78, 5.48), v(-1.88, 5.48), { tone: "a", bold: true }),
      txt(v(-2.35, 5.94), `Akım ${state.current} A`, "c", { small: true }),
      vec(v(2.78, 5.48), v(1.88, 5.48), { tone: "b", bold: true }),
      txt(v(2.35, 5.94), "Elektron", "c", { small: true }),

      seg(v(xStart, yStart), v(x(6) + .57, yStart)),
      seg(v(xStart, yStart), v(xStart, y(288) + .53)),
      txt(v(xStart, y(288) + .76), "Enerji (J)", "c", { small: true }),
      txt(v(x(6) + .36, yStart - 1.38), "Süre (s)", "c", { small: true }),
      txt(v(xStart, yStart - .58), "0", "c", { small: true }),
      txt(v(x(6), yStart - .58), "6", "c", { small: true }),
      seg(v(xStart, y(288)), v(x(6), y(288)), { tone: "muted", dash: true }),
      txt(v(xStart - .38, y(288)), "288", "w", { small: true }),
      seg(v(xStart, yStart), v(x(6), y(state.power * 6)), { tone: "b", bold: true }),
      seg(v(x(seconds), yStart), v(x(seconds), y(state.energy)), { tone: "muted", dash: true }),
      pt(v(x(seconds), y(state.energy)), undefined, "n", "warn"),
      txt(v(2.48, 1.22), `${state.power} W`, "c", { small: true, bold: true }),
    ],
    readout: [
      `${seconds} s’de ${state.charge} C geçer. Enerji ${state.energy} J olur.`,
      `Güç ${state.power} W. Grafikte saniye başına ${state.power} J artış var.`,
    ],
  };
}

export const electricalEnergyTimeFigures = {
  [electricalEnergyTimeTitle]: {
    caption: "Süreyi değiştir ve aynı doğrunun üzerinde ilerle. Direnç değiştiğinde doğrunun eğimini karşılaştır.",
    alt: "12 volt ile beslenen tek direnç devresi. Altta enerji ve süre eksenleri. Nokta seçilen andaki toplam enerjiyi, eğim gücü gösterir.",
    steps: ["6 Ω yük", "3 Ω yük"],
    param: { label: "Geçen süre", unit: " s", min: 1, max: 6, step: 1, init: 1 },
    draw: (time, step) => draw(energyModelResistances[step], time),
  },
  [electricalEnergyTimeExampleTitle]: {
    caption: "Dördüncü saniyede 96 J. Doğrunun eğimi 24 W.",
    alt: "12 volt ve 6 ohm devresinde akım 2 amper. Dört saniyede aktarılan enerji 96 joule, güç 24 watt.",
    draw: () => draw(6, 4),
  },
} satisfies Record<string, FigureDef>;
