import type { El } from "./figureKit";
import { A, C, L, S, T, mk } from "./biologyFigures060Kit";

const entryStates = [
  {
    label: "Doku basıncı daha yüksek",
    readout:
      "Doku tarafı kılcalın içinden daha yüksek basınçtadır. Örtüşen endotel kenarı içeri açılır ve sıvı lenf kılcalına geçebilir.",
  },
  {
    label: "Kılcal içi basınç artar",
    readout:
      "Kılcalın içindeki basınç yükseldiğinde açıklık kapanır. Kapak kenarı dokulara doğru geri hareketi sınırlar.",
  },
  {
    label: "Toplayıcı damar",
    readout:
      "Toplayıcı damardaki iç kapaklar geri akımı sınırlar. Damar kasılmaları, iskelet kaslarının hareketi ve solunum basınç farkı yaratabilir.",
  },
];

export const lymphEntryFigure = mk({
  caption:
    "Lenf geçidi şeması. Örtüşen endotel kenarı ve toplayıcı damar kapağı iki farklı yerde çalışır. Üç adım basınç farkının açıklığı nasıl değiştirdiğini gösterir.",
  alt: "Lenf kılcalı solda kapalı başlar. Üst duvardaki örtüşme ilk adımda içeri açılır, ikinci adımda kapanır. Üçüncü adım toplayıcı damarın iç kapağının yerini gösterir.",
  h: 349,
  steps: entryStates.map(({ label }) => label),
  draw: (_value, step) => {
    const common: El[] = [
      T(101, 45, "Doku sıvısı", "c", { bold: true }),
      C(64, 82, 4, { tone: "a", fill: "a" }),
      C(95, 102, 4, { tone: "a", fill: "a" }),
      C(123, 81, 4, { tone: "a", fill: "a" }),
    ];
    if (step === 2) {
      return {
        els: [
          ...common,
          L(62, 127, 468, 127, { tone: "b", bold: true }),
          L(62, 231, 468, 231, { tone: "b", bold: true }),
          S(
            [
              [240, 127],
              [262, 150],
              [276, 177],
            ],
            { tone: "b", open: true, bold: true },
          ),
          S(
            [
              [240, 231],
              [262, 209],
              [276, 193],
            ],
            { tone: "b", open: true, bold: true },
          ),
          A(111, 179, 203, 179, "a", { bold: true }),
          A(312, 179, 421, 179, "a", { bold: true }),
          T(266, 272, "Toplayıcı damar", "c", { tone: "b", bold: true }),
          T(266, 311, "Tek yönlü iç kapak", "c"),
        ],
        readout: [entryStates[step].readout],
      };
    }
    const open = step === 0;
    return {
      els: [
        ...common,
        S(
          [
            [171, 127],
            [119, 131],
            [74, 175],
            [102, 228],
            [171, 242],
          ],
          { tone: "b", open: true, bold: true },
        ),
        L(171, 242, 468, 242, { tone: "b", bold: true }),
        L(171, 127, 236, 127, { tone: "b", bold: true }),
        L(289, 127, 468, 127, { tone: "b", bold: true }),
        L(221, 128, open ? 252 : 287, 128, { tone: "b", bold: true }),
        S(
          [
            [289, 127],
            [275, 141],
            [open ? 247 : 231, open ? 170 : 132],
          ],
          { tone: "a", open: true, bold: true },
        ),
        ...(open
          ? [A(257, 80, 234, 180, "a", { bold: true })]
          : [L(217, 103, 286, 103, { tone: "muted", dash: true })]),
        T(270, 218, "Lenf kılcalı", "c", { tone: "b", bold: true }),
        T(265, 307, open ? "Geçit açık" : "Geçit kapalı", "c", { bold: true }),
      ],
      readout: [entryStates[step].readout],
    };
  },
});
