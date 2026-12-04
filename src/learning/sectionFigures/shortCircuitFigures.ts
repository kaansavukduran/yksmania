import { formatShortCircuitReading, shortCircuitCases, shortCircuitExampleTitle, shortCircuitPaths, shortCircuitPathsTitle } from "../shortCircuitPaths";
import { battery, resistor } from "./circuitElements";
import { circle, seg, txt, v, vec, type El, type FigureDef } from "./figureKit";

const left = -2.9;
const right = 2.9;

function bulb(x: number, y: number, powered: boolean): El[] {
  const r = .31;
  const d = .21;
  return [
    circle(v(x, y), r, { tone: powered ? "warn" : "ink", fill: powered ? "warn" : undefined }),
    seg(v(x - d, y - d), v(x + d, y + d)),
    seg(v(x - d, y + d), v(x + d, y - d)),
  ];
}

function lampBranch(y: number, powered: boolean, withMeter = false): El[] {
  if (!withMeter) return [seg(v(left, y), v(-.31, y)), ...bulb(0, y, powered), seg(v(.31, y), v(right, y))];
  return [
    seg(v(left, y), v(-1.40, y)),
    circle(v(-1.07, y), .33, { tone: "c" }),
    txt(v(-1.07, y), "V", "c", { small: true, bold: true }),
    seg(v(-.74, y), v(.76, y)),
    ...bulb(1.07, y, powered),
    seg(v(1.38, y), v(right, y)),
  ];
}

function shuntBranch(y: number, closed: boolean, hasMeter: boolean): El[] {
  const tone = closed ? "a" : "muted";
  const branch: El[] = hasMeter
    ? [
      seg(v(left, y), v(closed ? -.33 : -.70, y), { tone }),
      circle(v(0, y), .33, { tone }),
      txt(v(0, y), "A", "c", { small: true, bold: true }),
      seg(v(.33, y), v(right, y), { tone }),
    ]
    : closed
      ? [seg(v(left, y), v(right, y), { tone, bold: true })]
      : [seg(v(left, y), v(-.37, y), { tone }), seg(v(.37, y), v(right, y), { tone })];
  if (closed) branch.push(vec(v(.69, y + .30), v(1.7, y + .30), { tone }));
  return branch;
}

function draw(index: number, closed: boolean, selectable = false) {
  const circuit = shortCircuitCases[index];
  const { emf, internalResistance, sourceCurrent, railVoltage, lampCurrent } = shortCircuitPaths(index, closed);
  const sourceY = index === 1 ? .64 : -1.56;
  const primaryY = index === 1 ? -1.56 : 2.28;
  const secondaryY = index === 0 || index === 2 ? .65 : null;
  const shuntY = index === 1 ? 2.28 : index === 0 ? -.26 : 1.44;
  const title = closed ? "Şönt kolu bağlı" : "Şönt kolu açık";
  return {
    els: [
      seg(v(left, -1.56), v(left, 2.28)),
      seg(v(right, -1.56), v(right, 2.28)),
      ...battery(v(-.17, sourceY), v(left, sourceY), `${emf} V`),
      ...resistor(v(-.17, sourceY), v(right, sourceY), `İç ${internalResistance} Ω`),
      ...(selectable ? ["Altta tel", "Üstte tel", "A kolu"].map((label, pick) =>
        txt(v((pick - 1) * 2.1, 3.69), label, "c", { small: true, bold: pick === index, pick })
      ) : []),
      txt(v(left, 2.83), "1", "c", { bold: true }),
      txt(v(right, 2.83), "2", "c", { bold: true }),
      ...lampBranch(primaryY, lampCurrent > 0),
      ...(secondaryY === null ? [] : lampBranch(secondaryY, lampCurrent > 0 && !circuit.voltmeterBranch, circuit.voltmeterBranch)),
      ...shuntBranch(shuntY, closed, circuit.shuntMeter),
      txt(v(0, -2.52), title, "c", { small: true, bold: true }),
    ],
    readout: [
      `${circuit.name}. Düğüm farkı ${formatShortCircuitReading(railVoltage)} V. Lamba başına ${formatShortCircuitReading(lampCurrent)} A.`,
      `Kaynak akımı ${formatShortCircuitReading(sourceCurrent)} A.${circuit.voltmeterBranch ? " Voltmetreyle seri kolda akım 0 A." : ""}`,
    ],
  };
}

export const shortCircuitFigures = {
  [shortCircuitPathsTitle]: {
    caption: "Üç bağlantı şeklinde aynı iki düğümü bul. Şönt kolunu kapatarak lamba ve kaynak akımlarını karşılaştır.",
    alt: "İki düğüm arasında lamba ve şönt kolları. 6 V kaynak ile seri iç direnci bir yan kolda. Şönt kolu açık veya bağlı.",
    steps: ["Şönt kolu açık", "Şönt kolu bağlı"],
    picks: shortCircuitCases.map(({ name }) => ({ label: name, title: name, detail: ["İki düşey tel, ortak iki düğümü gösterir."] })),
    draw: (_value, step, pick) => draw(Math.max(0, pick ?? 0), step === 1, true),
  },
  [shortCircuitExampleTitle]: {
    caption: "İki lambanın uçları arasındaki gerilim, ideal tel bağlanınca sıfıra düşer.",
    alt: "İki lambanın altındaki ideal tel aynı iki düğümü bağlamış. Lambalar sönük. Düğüm gerilimi ve lamba akımı sıfır.",
    draw: () => draw(0, true),
  },
} satisfies Record<string, FigureDef>;
