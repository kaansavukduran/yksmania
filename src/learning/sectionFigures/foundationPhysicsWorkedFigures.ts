import { poly, seg, txt, v, vec, type FigureDef, type Tone } from "./figureKit";

import { expansionWorkedFigure, magnetWorkedFigure } from "../foundationPhysicsWorkedExamples";

const initialLength = 2.5;
const temperatureRise = 60 - 20;
const expansionCoefficient = 20e-6;
const extension = initialLength * temperatureRise * expansionCoefficient;
const format = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 3 }).format;

function rodLength() {
  const left = -4.48;
  const beforeEnd = 1.47;
  const afterEnd = beforeEnd + extension * 1000 * .88;
  return {
    els: [
      seg(v(left, -.6), v(left, 2.16), { tone: "muted", bold: true }),
      seg(v(left, 1.54), v(beforeEnd, 1.54), { tone: "b", bold: true }),
      seg(v(left, .06), v(beforeEnd, .06), { tone: "b", bold: true }),
      seg(v(beforeEnd, .06), v(afterEnd, .06), { tone: "a", bold: true }),
      seg(v(beforeEnd, -.76), v(beforeEnd, 1.83), { tone: "muted", dash: true }),
      seg(v(afterEnd, -.76), v(afterEnd, .34), { tone: "muted", dash: true }),
      seg(v(beforeEnd, -.76), v(afterEnd, -.76), { tone: "a" }),
      txt(v(-1.62, 2.15), `İlk boy ${format(initialLength)} m`, "c", { small: true, bold: true }),
      txt(v(-1.62, .67), `Son boy ${format(initialLength + extension)} m`, "c", { small: true, bold: true }),
      txt(v((beforeEnd + afterEnd) / 2, -1.34), `+${format(extension * 1000)} mm`, "c", { small: true, bold: true }),
    ],
    readout: [
      `ΔT = ${temperatureRise} °C. Uzama ${format(extension)} m = ${format(extension * 1000)} mm.`,
      `Çubuğun son boyu ${format(initialLength + extension)} m. Çizimde uç farkı büyütüldü.`,
    ],
  } satisfies ReturnType<FigureDef["draw"]>;
}

function poleBlock(a: number, b: number, name: string, color: Tone) {
  return [
    poly([v(a, -.49), v(b, -.49), v(b, .49), v(a, .49)], { fill: color, tone: "ink" }),
    txt(v((a + b) / 2, 0), name, "c", { small: true, bold: true }),
  ];
}

export const expansionWorkedFigures = {
  [expansionWorkedFigure]: {
    alt: "İki yatay çubuğun sol uçları aynı hizada. İlk boy 2,5 metre, ikinci boy 2,502 metre. Sağ uç farkı 2 milimetre ve şemada büyütülmüş.",
    caption: "İlk boy ve son boy aynı başlangıç çizgisinden okunur. Sağda aralarındaki 2 mm fark gösterilir.",
    draw: rodLength,
  },
} satisfies Record<string, FigureDef>;

export const magnetWorkedFigures = {
  [magnetWorkedFigure]: {
    alt: "Soldaki X mıknatısı N–S, sağdaki Y mıknatısı S–N. Ortadaki iki S kutbu birbirini iter. Kuvvet okları eşit boyda, zıt yönde ve farklı cisimlerdedir.",
    caption: "X’in sağ ucu S ise onu iten Y’nin solu da S olur. Y’nin öbür ucu N’dir.",
    draw: () => ({
      els: [
        ...poleBlock(-4.26, -2.58, "N", "warn"),
        ...poleBlock(-2.58, -.9, "S", "b"),
        ...poleBlock(.9, 2.58, "S", "b"),
        ...poleBlock(2.58, 4.26, "N", "warn"),
        vec(v(-1.45, 1.32), v(-2.8, 1.32), { tone: "a", bold: true }),
        vec(v(1.45, 1.32), v(2.8, 1.32), { tone: "a", bold: true }),
        txt(v(-2.58, -.99), "Mıknatıs X", "c", { small: true, bold: true }),
        txt(v(2.58, -.99), "Mıknatıs Y", "c", { small: true, bold: true }),
        txt(v(0, 1.94), "Eşit ve zıt kuvvetler", "c", { small: true }),
      ],
      readout: ["Y’nin solu S, sağı N. Karşı karşıya gelen S kutupları birbirini iter."],
    }),
  },
} satisfies Record<string, FigureDef>;
