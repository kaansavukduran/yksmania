import { externalLoad, formatInternalMeasurement as f, internalSourceResistance, internalSourceTitle, sourceEmf } from "../internalSourceResistance";
import { battery, resistor } from "./circuitElements";
import { circle, poly, pt, seg, txt, v, vec, type FigureDef } from "./figureKit";

function draw(inside: number, closed: boolean) {
  const state = internalSourceResistance(inside, closed);
  return {
    els: [
      poly([v(-3.05, .8), v(3.05, .8), v(3.05, -1.10), v(-3.05, -1.10)], { tone: "muted", dash: true }),
      seg(v(-3.8, 0), v(-3.0, 0)),
      ...battery(v(-3.0, 0), v(-.45, 0), `ε = ${sourceEmf} V`),
      ...resistor(v(-.45, 0), v(3.0, 0), ""),
      seg(v(3.0, 0), v(3.8, 0)),
      txt(v(1.34, .45), `r = ${inside} Ω`, "c", { small: true }),

      poly([v(-3.8, 0), v(-3.8, 2.43), v(-.36, 2.43)], { open: true }),
      poly([v(.36, 2.43), v(3.8, 2.43), v(3.8, 0)], { open: true }),
      circle(v(0, 2.43), .36, { tone: "c" }),
      txt(v(0, 2.43), "V", "c", { small: true, bold: true }),
      txt(v(0, 3.16), `${f(state.terminalVoltage)} V`, "c", { small: true, bold: true }),
      pt(v(-3.8, 0), undefined, "n"),
      pt(v(3.8, 0), undefined, "n"),

      poly([v(-3.8, 0), v(-3.8, -2.24), v(-2.6, -2.24)], { open: true }),
      ...resistor(v(-2.6, -2.24), v(.34, -2.24), ""),
      txt(v(-1.12, -2.95), `R = ${externalLoad} Ω`, "c", { small: true }),
      seg(v(.34, -2.24), v(1.14, -2.24)),
      seg(v(1.14, -2.24), closed ? v(2.05, -2.24) : v(1.92, -1.8)),
      poly([v(2.05, -2.24), v(3.8, -2.24), v(3.8, 0)], { open: true }),
      ...(closed ? [vec(v(-3.8, -1.10), v(-3.8, -.45), { tone: "a" as const, bold: true })] : []),
      txt(v(0, -3.61), `I = ${f(state.current)} A`, "c", { small: true, bold: true }),
    ],
    readout: [
      `İç düşüm ${f(state.internalDrop)} V. Üreteç uçları ${f(state.terminalVoltage)} V.`,
      `Ana devrede ${f(state.current)} A. İdeal voltmetre akım çekmez.`,
    ],
  };
}

export const internalSourceFigures = {
  [internalSourceTitle]: {
    caption: "Anahtarı açıp kapat ve iç direnci değiştir. Voltmetrenin aynı iki uca bağlı kaldığını izle.",
    alt: "Kesik çizgili bölgede ideal pil ve seri iç direnç. İdeal voltmetre iki üreteç ucuna paralel. Alt yük yolunda direnç ve anahtar var.",
    steps: ["Anahtar kapalı", "Anahtar açık"],
    param: { label: "İç direnç", unit: " Ω", min: 0, max: 4, step: 1, init: 1 },
    draw: (inside, step) => draw(inside, step === 0),
  },
} satisfies Record<string, FigureDef>;
