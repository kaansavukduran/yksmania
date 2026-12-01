import { battery, resistor } from "./circuitElements";
import { fmt, seg, txt, v, vec, type FigureDef } from "./figureKit";

export const seriesCircuitTitle = "Seri bağda aynı akım, paylaşılan gerilim";
const firstResistance = 2;

export function seriesCircuitReading(supply: number, secondResistance: number) {
  const resistance = firstResistance + secondResistance;
  const current = supply / resistance;
  return {
    resistance,
    current,
    firstDrop: current * firstResistance,
    secondDrop: current * secondResistance,
  };
}

function display(value: number) {
  return `${Math.abs(value - Number(value.toFixed(2))) > 1e-10 ? "≈ " : ""}${fmt(value, 2)}`;
}

function seriesCircuit(supply: number, initial: number): FigureDef {
  return {
    caption: "R₂’yi değiştir. Aynı akım, tek devre yolunda iki dirençten de geçer. Pilin gerilimi iki dirençte paylaşılır.",
    alt: `${supply} volt pil ve seri iki dirençten oluşan tek halka. İlk direnç 2 ohm, ikinci direnç sürgüyle değişir. Pilin artı ucu üstte, alt koldaki akım oku sola yönelir. Akım ve iki gerilim düşümü çizimin altında yazılır.`,
    param: { label: "İkinci direnç R₂", min: 2, max: 8, step: 1, init: initial, unit: " Ω" },
    draw: (second) => {
      const { resistance, current, firstDrop, secondDrop } = seriesCircuitReading(supply, second);
      return {
        els: [
          ...battery(v(0, 0), v(0, 3), `${supply} V`),
          seg(v(0, 3), v(1, 3)),
          ...resistor(v(1, 3), v(3.5, 3), "R₁ = 2 Ω", "a"),
          ...resistor(v(3.5, 3), v(6, 3), `R₂ = ${second} Ω`, "b"),
          seg(v(6, 3), v(6, 0)),
          seg(v(6, 0), v(0, 0)),
          vec(v(3.65, -0.4), v(2.35, -0.4), { tone: "c", bold: true }),
          txt(v(3, -0.6), "I", "s", { small: true, tone: "c" }),
        ],
        readout: [
          `Toplam direnç ${resistance} Ω. İki elemanda da akım ${display(current)} A.`,
          `Gerilim düşümleri R₁’de ${display(firstDrop)} V ve R₂’de ${display(secondDrop)} V. Toplam ${supply} V.`,
        ],
      };
    },
  };
}

export const seriesCircuitFigure = seriesCircuit(12, 4);
// The story task uses a separate 12 V circuit with 2 Ω and 4 Ω resistors.
export const seriesCircuitStoryFigure = seriesCircuit(9, 3);
