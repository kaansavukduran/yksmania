import { formatOhmMeasurement } from "../ohmFixedResistance";
import { parallelSupplyVoltage, threeParallelExampleTitle, threeParallelMeasurements, threeParallelTitle } from "../threeParallelMeasurements";
import { battery, resistor } from "./circuitElements";
import { circle, pt, seg, txt, v, vec, type El, type FigureDef } from "./figureKit";

const left = .2;
const right = 8.0;
const rows = [1.69, 3.72, 5.75];
const resistanceLeft = 3.0;
const resistanceRight = 5.7;

function draw(value: number, thirdClosed: boolean) {
  const state = threeParallelMeasurements(value, thirdClosed);
  const [first, second, third] = state.branchCurrents;
  const els: El[] = [
    seg(v(left, 0), v(left, rows[2])),
    seg(v(right, rows[2]), v(right, 0)),
    ...battery(v(right, 0), v(left, 0), `${parallelSupplyVoltage} V`),
    txt(v(left - .42, .60), `${formatOhmMeasurement(state.sourceCurrent)} A`, "w", { small: true, bold: true }),
    vec(v(left, .33), v(left, 1.17), { tone: "a" }),
    vec(v(left, 2.05), v(left, 3.12), { tone: "a" }),
  ];

  rows.forEach((y, index) => {
    const connected = index < 2 || thirdClosed;
    const current = state.branchCurrents[index];
    const tone = connected ? "ink" : "muted";
    const meterY = y + .9;
    const meterX = (resistanceLeft + resistanceRight) / 2;
    els.push(
      ...resistor(v(resistanceLeft, y), v(resistanceRight, y), ""),
      seg(v(resistanceRight, y), v(right, y)),
      seg(v(resistanceLeft, y), v(resistanceLeft, meterY)),
      seg(v(resistanceLeft, meterY), v(meterX - .36, meterY)),
      circle(v(meterX, meterY), .36, { tone: "c" }),
      txt(v(meterX, meterY), "V", "c", { small: true, bold: true }),
      seg(v(meterX + .36, meterY), v(resistanceRight, meterY)),
      seg(v(resistanceRight, meterY), v(resistanceRight, y)),
      pt(v(resistanceLeft, y), undefined, "n"), pt(v(resistanceRight, y), undefined, "n"),
      txt(v(meterX, y - .4), `${state.resistances[index]} Ω`, "c", { small: true }),
      txt(v(meterX + .74, meterY), `${state.voltages[index]} V`, "e", { small: true, bold: true }),
      txt(v(1.39, y - .36), `${formatOhmMeasurement(current)} A`, "c", { small: true, tone }),
    );
    if (connected) {
      els.push(seg(v(left, y), v(resistanceLeft, y)), vec(v(1.05, y), v(1.83, y), { tone: "a" }));
    } else {
      els.push(seg(v(left, y), v(1.08, y)), seg(v(1.87, y), v(resistanceLeft, y)), seg(v(1.08, y), v(1.63, y + .4)));
    }
  });

  if (thirdClosed) els.push(vec(v(left, 4.12), v(left, 5.08), { tone: "a" }));
  return {
    els,
    readout: [
      `Kol akımları alttan üste ${[first, second, third].map(v => `${formatOhmMeasurement(v)} A`).join(", ")}. Ana akım ${formatOhmMeasurement(state.sourceCurrent)} A.`,
      `Eşdeğer direnç ${formatOhmMeasurement(state.equivalent)} Ω. Üst direncin iki ucu arasındaki fark ${state.voltages[2]} V.`,
    ],
  };
}

export const threeParallelMeasurementFigures = {
  [threeParallelTitle]: {
    caption: "Üst direnci değiştir. Üst kolu açıp diğer iki voltmetreyi ve ana akımı karşılaştır.",
    alt: "Üç paralel direnç ve üç ayrı voltmetre. Üst koldaki anahtar açılınca üst direncin akımı sıfırlanır, diğer ikisinin uç gerilimi 12 volt kalır.",
    steps: ["Üç kol kapalı", "Üst kol açık"],
    param: { label: "Üst direnç", unit: " Ω", min: 4, max: 12, step: 1, init: 4 },
    draw: (value, step) => draw(value, step === 0),
  },
  [threeParallelExampleTitle]: {
    caption: "Üst kol açıldı. Alt ve orta kolun toplamı 3 A.",
    alt: "Üst kol açık. Direnç akımları alttan üste 1, 2 ve 0 amper. Ana akım 3 amper.",
    draw: () => draw(4, false),
  },
} satisfies Record<string, FigureDef>;
