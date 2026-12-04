import type { El } from "./figureKit";
import { A, C, S, T, mk } from "./biologyFigures060Kit";

const stages = [
  {
    label: "Parçacığı tanı",
    detail: "Fagosit parçacığı tanır. Hücre zarı onu çevrelemeye başlar.",
  },
  {
    label: "Koful oluştur",
    detail:
      "Zar uçları birleşir. Parçacık hücre içinde zarlı bir paket olan fagozomda kalır.",
  },
  {
    label: "Lizozomla birleştir",
    detail:
      "Sindirim enzimleri taşıyan lizozom, parçacığı içeren kofulla birleşir.",
  },
  {
    label: "Parçacığı sindir",
    detail: "Birleşen bölmede enzimler parçacığı daha küçük parçalara ayırır.",
  },
  {
    label: "Kalıntıyı dışarı bırak",
    detail:
      "Sindirilmeden kalan bazı maddeler, hücre zarına ulaşan bölümden dışarı bırakılabilir.",
  },
];

export const phagocytosisFigure = mk({
  caption:
    "Fagositoz şeması. Aynı parçacığın zarla çevrilmesini, lizozomla birleşmesini ve kalıntının çıkmasını sırayla izle.",
  alt: "Fagositin yanında bir parçacık belirir. Parçacık zarlı kofula alınır, lizozom bu kofulla birleşir. Parçacığın yıkımı ve kalan kısmın hücre dışına çıkışı ayrı durumlardır.",
  h: 341,
  steps: stages.map(({ label }) => label),
  draw: (_value, step) => {
    const boundary: [number, number][] =
      step === 0
        ? [
            [90, 177],
            [125, 105],
            [213, 75],
            [301, 86],
            [371, 116],
            [443, 120],
            [423, 137],
            [377, 152],
            [377, 194],
            [423, 207],
            [444, 226],
            [374, 221],
            [308, 255],
            [209, 263],
            [128, 235],
          ]
        : [
            [90, 177],
            [125, 105],
            [213, 75],
            [301, 86],
            [371, 116],
            [397, 181],
            [374, 221],
            [308, 255],
            [209, 263],
            [128, 235],
          ];
    const els: El[] = [
      S(boundary, { tone: "b", fill: "b", bold: true }),
      C(180, 172, 34, { tone: "c", fill: "c", thin: true }),
      T(168, 125, "Çekirdek", "c", { tone: "c" }),
      T(267, 305, stages[step].label, "c", { bold: true }),
    ];
    if (step === 0) {
      els.push(
        C(438, 174, 14, { tone: "warn", fill: "warn", bold: true }),
        T(438, 263, "Parçacık", "c", { tone: "warn", bold: true }),
      );
    } else if (step < 3) {
      els.push(
        C(322, 173, 36, { tone: "a", fill: "a", bold: true }),
        C(322, 173, 13, { tone: "warn", fill: "warn", bold: true }),
        T(320, 234, "Fagozom", "c", { tone: "a", bold: true }),
      );
      if (step === 2)
        els.push(
          C(241, 120, 17, { tone: "warn", fill: "warn" }),
          A(256, 128, 293, 150, "warn"),
          T(250, 49, "Lizozom", "c", { tone: "warn", bold: true }),
        );
    } else if (step === 3) {
      els.push(
        C(319, 175, 44, { tone: "a", fill: "a", bold: true }),
        C(307, 162, 5, { tone: "warn", fill: "warn" }),
        C(333, 176, 5, { tone: "warn", fill: "warn" }),
        C(319, 189, 5, { tone: "warn", fill: "warn" }),
        T(307, 248, "Sindirim bölmesi", "c", { tone: "a", bold: true }),
      );
    } else {
      els.push(
        C(398, 172, 20, { tone: "a", dash: true }),
        A(420, 171, 456, 171, "warn"),
        C(468, 165, 4, { tone: "warn", fill: "warn" }),
        C(482, 180, 4, { tone: "warn", fill: "warn" }),
        T(440, 224, "Kalıntı", "c", { tone: "warn", bold: true }),
      );
    }
    return { els, readout: [stages[step].detail] };
  },
});
