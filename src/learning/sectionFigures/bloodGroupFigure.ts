import {
  aboGroups,
  antigenNames,
  antibodies,
  antibodyNames,
  type Antigen,
} from "../bloodGroupEvidence";
import { C, L, PL, T, mk } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

function surfaceMark(antigen: Antigen, x: number, y: number): El {
  return antigen === "A"
    ? C(x, y, 9, { tone: "b", fill: "b", bold: true })
    : PL(
        [
          [x, y - 10],
          [x + 10, y],
          [x, y + 10],
          [x - 10, y],
        ],
        { tone: "a", fill: "a", bold: true },
      );
}

function antibodyMark(antigen: Antigen, x: number, y: number): El[] {
  const tone = antigen === "A" ? "b" : "a";
  return [
    L(x, y + 20, x, y, { tone, bold: true }),
    L(x, y, x - 12, y - 13, { tone, bold: true }),
    L(x, y, x + 12, y - 13, { tone, bold: true }),
  ];
}

export const bloodGroupFigure = mk({
  caption:
    "ABO modelinde A antijeni yuvarlak, B antijeni baklava işaretiyle çizilir. Plazmadaki Y biçimli antikorların adları ayrıca yazılır.",
  alt: "Solda alyuvar ve yüzeyindeki A ve B işaretleri, sağda plazmadaki ilgili antikorlar. İleri ve Geri ile dört ABO grubu seçilir.",
  h: 271,
  steps: aboGroups.map(({ name }) => `${name} grubu`),
  draw: (_value, step) => {
    const { name, antigens } = aboGroups[step];
    const immune = antibodies(antigens);
    const els: El[] = [
      T(144, 34, "Alyuvar zarı", "c", { bold: true }),
      T(400, 34, "Plazma", "c", { bold: true }),
      C(144, 125, 56, { tone: "warn", fill: "warn", bold: true }),
      C(144, 125, 25, { tone: "warn", thin: true }),
      L(270, 49, 270, 211, { tone: "muted", dash: true }),
      T(144, 236, antigenNames(antigens), "c", { bold: true }),
      T(400, 236, antibodyNames(immune), "c", { bold: true }),
    ];
    antigens.forEach((antigen, i) => {
      const direction = i === 0 ? -1 : 1;
      els.push(
        surfaceMark(antigen, 144 + 56 * direction, 125),
        surfaceMark(antigen, 144, 125 + 56 * direction),
      );
    });
    immune.forEach((antigen, i) =>
      els.push(
        ...antibodyMark(antigen, immune.length === 1 ? 400 : 365 + 70 * i, 121),
      ),
    );
    const surface = antigens.length
      ? `${antigenNames(antigens)} antijeni bulunur`
      : "A ve B antijeni yoktur";
    const plasma = immune.length
      ? `${antibodyNames(immune)} bulunur`
      : "Anti-A ve anti-B bulunmaz";
    return {
      els,
      readout: [
        `${name} grubu. Alyuvar yüzeyinde ${surface}. Plazmada ${plasma}.`,
      ],
    };
  },
});
