import { circuitSwitchExampleTitle, circuitSymbols, circuitSymbolsTitle } from "../circuitSymbolGuide";
import { battery, resistor } from "./circuitElements";
import { circle, seg, txt, v, vec, type El, type FigureDef } from "./figureKit";

function terminals(radius: number): El[] {
  return [seg(v(-2.7, 0), v(-radius, 0)), seg(v(radius, 0), v(2.7, 0))];
}

function switchContacts(open: boolean): El[] {
  return [
    ...terminals(.82),
    circle(v(-.82, 0), .11, { tone: "ink" }),
    circle(v(.82, 0), .11, { tone: "ink" }),
    seg(v(-.79, .06), open ? v(.62, .64) : v(.74, 0), { tone: "a", bold: true }),
  ];
}

function labeledMeter(letter: "A" | "V"): El[] {
  return [...terminals(.60), circle(v(0, 0), .60, { tone: "ink" }), txt(v(0, 0), letter, "c", { bold: true })];
}

const symbols: Record<(typeof circuitSymbols)[number]["id"], () => El[]> = {
  wire: () => [seg(v(-2.7, 0), v(2.7, 0))],
  open: () => switchContacts(true),
  closed: () => switchContacts(false),
  lamp: () => [
    ...terminals(.64),
    circle(v(0, 0), .64, { tone: "ink" }),
    seg(v(-.43, -.43), v(.43, .43)),
    seg(v(-.43, .43), v(.43, -.43)),
  ],
  cell: () => battery(v(-2.7, 0), v(2.7, 0), ""),
  resistor: () => resistor(v(-2.7, 0), v(2.7, 0), ""),
  rheostat: () => [
    ...resistor(v(-2.7, 0), v(2.7, 0), ""),
    vec(v(.76, 1.0), v(.12, .20), { tone: "a", bold: true }),
  ],
  ammeter: () => labeledMeter("A"),
  voltmeter: () => labeledMeter("V"),
  battery: () => [
    seg(v(-2.7, 0), v(-.66, 0)),
    seg(v(-.22, 0), v(.22, 0)),
    seg(v(.66, 0), v(2.7, 0)),
    seg(v(-.66, -.31), v(-.66, .31), { bold: true }),
    seg(v(-.22, -.60), v(-.22, .60)),
    seg(v(.22, -.31), v(.22, .31), { bold: true }),
    seg(v(.66, -.60), v(.66, .60)),
    txt(v(-1.01, -.79), "−", "c", { small: true }),
    txt(v(1.01, -.79), "+", "c", { small: true }),
  ],
};

function draw(step: number) {
  const symbol = circuitSymbols[step];
  return {
    els: [
      ...symbols[symbol.id](),
      txt(v(0, 1.68), symbol.name, "c", { bold: true }),
      txt(v(-2.85, -1.08), "", "c"),
      txt(v(2.85, -1.08), "", "c"),
    ],
    readout: [symbol.shape, symbol.role],
  };
}

export const circuitSymbolFigures = {
  [circuitSymbolsTitle]: {
    caption: "İleri ve Geri ile simgeleri karşılaştır. Ölçücüleri harflerinden, anahtarları temas uçlarından oku.",
    alt: "Seçilen devre elemanının iki ucu ve simgesi. Altında simgenin metin eşdeğeri ve elemanın görevi var.",
    steps: circuitSymbols.map(symbol => symbol.name),
    draw: (_value, step) => draw(step),
  },
  [circuitSwitchExampleTitle]: {
    caption: "Anahtarın kolu sağ uca değmiyor. Tek akım yolu burada kesilmiş.",
    alt: "Sol temas noktasından yükselen anahtar kolu sağdaki açık temas noktasına değmiyor.",
    draw: () => draw(2),
  },
} satisfies Record<string, FigureDef>;
