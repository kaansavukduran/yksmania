import { formatOhmMeasurement } from "../ohmFixedResistance";
import { threeSeriesExampleTitle, threeSeriesMeasurements, threeSeriesTitle } from "../threeSeriesMeasurements";
import { battery, resistor } from "./circuitElements";
import { circle, pt, seg, txt, v, vec, type El, type FigureDef } from "./figureKit";

const top = 2.6;
const left = 0;
const right = 9.45;
const resistors = [[.5, 3], [3.45, 5.95], [6.4, 8.9]] as const;

function voltmeter(a: number, b: number, voltage: number): El[] {
  const x = (a + b) / 2;
  const height = 4.25;
  return [
    seg(v(a, top), v(a, height)),
    seg(v(a, height), v(x - .43, height)),
    circle(v(x, height), .43, { tone: "c" }),
    txt(v(x, height), "V", "c", { small: true, bold: true }),
    seg(v(x + .43, height), v(b, height)),
    seg(v(b, height), v(b, top)),
    pt(v(a, top), undefined, "n"), pt(v(b, top), undefined, "n"),
    txt(v(x, 5.1), `${formatOhmMeasurement(voltage)} V`, "c", { small: true, bold: true }),
  ];
}

function draw(thirdResistance: number, step: number) {
  const { resistances, equivalent, current, sourceVoltage, voltages } = threeSeriesMeasurements(thirdResistance);
  const els: El[] = [
    ...battery(v(right, 0), v(left, 0), `${sourceVoltage} V`),
    seg(v(left, 0), v(left, top)), seg(v(right, 0), v(right, top)),
    vec(v(-.40, .70), v(-.40, 1.9), { tone: "a", bold: true }),
    txt(v(-.86, 1.25), `${formatOhmMeasurement(current)} A`, "w", { small: true, bold: true }),
  ];
  if (step === 2) {
    els.push(...resistor(v(left, top), v(right, top), `${equivalent} Ω`));
  } else {
    resistors.forEach(([a, b], index) => {
      const previous = index > 0 ? resistors[index - 1][1] : left;
      els.push(
        seg(v(previous, top), v(a, top)),
        ...resistor(v(a, top), v(b, top), ""),
        txt(v((a + b) / 2, 1.86), `R${"₁₂₃"[index]} ${resistances[index]} Ω`, "c", { small: true, bold: true }),
      );
      if (step === 1) els.push(...voltmeter(a, b, voltages[index]));
    });
    els.push(seg(v(resistors[2][1], top), v(right, top)));
  }
  return {
    els,
    readout: [
      `Ortak akım ${formatOhmMeasurement(current)} A. Eşdeğer direnç ${equivalent} Ω.`,
      step === 1
        ? `Gerilimler ${voltages.map(voltage => `${formatOhmMeasurement(voltage)} V`).join(", ")}. Toplam ${sourceVoltage} V.`
        : `Kaynak gerilimi ${sourceVoltage} V.`,
    ],
  };
}

export const threeSeriesMeasurementFigures = {
  [threeSeriesTitle]: {
    caption: "Son direnci değiştir. Voltmetreleri ekle ve üç direnci tek eşdeğerle karşılaştır.",
    alt: "24 voltluk kaynakla üç seri direnç. İkinci adımda her direncin iki ucuna ayrı voltmetre eklenir. Son adımda tek eşdeğer direnç kullanılır. Ortak akım ile ölçümler şekil altında yazılıdır.",
    param: { label: "Üçüncü direnç", unit: " Ω", min: 1, max: 7, step: 1, init: 7 },
    steps: ["Tek akım yolu", "Üç voltmetre", "Eşdeğer direnç"],
    draw,
  },
  [threeSeriesExampleTitle]: {
    caption: "Üç ayrı voltmetre 4, 6 ve 14 V gösterir. Kaynak gerilimi 24 V.",
    alt: "Üç seri direncin iki uçlarına ayrı voltmetreler bağlı. Soldan sağa 4, 6 ve 14 volt. Ortak akım 2 amper.",
    draw: () => draw(7, 1),
  },
} satisfies Record<string, FigureDef>;
