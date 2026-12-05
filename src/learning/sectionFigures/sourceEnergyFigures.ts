import { formatOhmMeasurement } from "../ohmFixedResistance";
import { idealSourceVoltage, sourceEnergyExampleTitle, sourceEnergyPerCharge, sourceEnergyTitle } from "../sourceEnergyPerCharge";
import { battery } from "./circuitElements";
import { circle, seg, txt, v, vec, type FigureDef } from "./figureKit";

const format = formatOhmMeasurement;
function draw(requestedCharge: number, closed: boolean) {
  const state = sourceEnergyPerCharge(requestedCharge, closed);
  return {
    els: [
      ...battery(v(3.67, 0), v(-3.67, 0), `${format(idealSourceVoltage)} V`),
      seg(v(-3.67, 0), v(-3.67, 2.3)),
      seg(v(-3.67, 2.3), v(-.99, 2.3)),
      seg(v(-.99, 2.3), closed ? v(.24, 2.3) : v(.01, 2.82)),
      seg(v(.24, 2.3), v(3.67, 2.3)),
      seg(v(3.67, 2.3), v(3.67, 1.57)),
      seg(v(3.67, .73), v(3.67, 0)),
      circle(v(3.67, 1.15), .42, { fill: closed ? "warn" : undefined, tone: "ink" }),
      seg(v(3.43, .91), v(3.91, 1.39)),
      seg(v(3.43, 1.39), v(3.91, .91)),
      txt(v(1.93, 1.14), closed ? "Lamba yanar" : "Lamba sönük", "c", { small: true, bold: true }),
      txt(v(-2.28, -.71), "+ kutup", "c", { small: true }),
      txt(v(2.28, -.71), "− kutup", "c", { small: true }),
      ...(closed ? [
        vec(v(-2.49, 3.15), v(-1.36, 3.15), { tone: "a" as const, bold: true }),
        vec(v(2.49, 3.15), v(1.36, 3.15), { tone: "b" as const, bold: true }),
        txt(v(-1.93, 3.72), "Akım", "c", { small: true }),
        txt(v(1.93, 3.72), "Elektron", "c", { small: true }),
      ] : [txt(v(0, 3.72), "Anahtar açık", "c", { small: true })]),
    ],
    readout: [
      `Pil uçları ${format(state.volts)} V. Kesitten geçen yük ${format(state.charge)} C. Aktarılan enerji ${format(state.joules)} J.`,
      closed ? "Dış devrede akım artıdan eksiye, elektronlar eksiden artıya gider." : "Kapalı bir yol oluşmadığı için devreye enerji aktarımı yok.",
    ],
  };
}

export const sourceEnergyFigures = {
  [sourceEnergyTitle]: {
    caption: "Anahtarı kapat, geçen yükü değiştir ve pilin aktardığı enerjiyi oku.",
    alt: "Bir pil, anahtar ve lamba. Anahtar kapanınca dış devrede akım ve elektron hareketi zıt yönlü iki okla gösterilir.",
    steps: ["Anahtar açık", "Anahtar kapalı"],
    param: { label: "Kapalı yolda geçen yük", unit: " C", min: 1, max: 6, step: 1, init: 1 },
    draw: (charge, step) => draw(charge, step === 1),
  },
  [sourceEnergyExampleTitle]: {
    caption: "Her coulomb için 1,5 J. Üç coulomb için 4,5 J.",
    alt: "İdeal 1,5 volt pil bağlı. Üç coulomb geçince devreye 4,5 joule enerji aktarılmış.",
    draw: () => draw(3, true),
  },
} satisfies Record<string, FigureDef>;
