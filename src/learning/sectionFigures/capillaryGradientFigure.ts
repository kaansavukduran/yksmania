import type { El, Tone } from "./figureKit";
import { A, C, L, PL, R, T, mk } from "./biologyFigures060Kit";

const arterialPressure = 40;
const venousPressure = 15;
const oncoticPressure = 25;
const pressureDrop = arterialPressure - venousPressure;
const border = (100 * (arterialPressure - oncoticPressure)) / pressureDrop;
const x = (position: number) => 91 + 365 * (position / 100);
const y = (pressure: number) => 234 - 4 * pressure;
const format = (value: number) =>
  value.toLocaleString("tr-TR", { maximumFractionDigits: 1 });

export const capillaryGradientFigure = mk({
  caption:
    "Kaynaktaki klasik Starling örneğinin ölçekli grafiği. Diğer basınç terimleri sıfır kabul edilir. Bu çizim sıvı geçişinin basınç yönünü gösterir.",
  alt: "Solda atardamar, sağda toplardamar ucu. Damar basıncı 40'tan 15 mmHg'ye iner. Karşı etki 25 mmHg'de yatay kalır. Seçilen konumda farkın yönü damarın altında gösterilir.",
  h: 437,
  param: {
    label: "Kılcal boyunca konum",
    min: 0,
    max: 100,
    step: 5,
    init: 0,
    unit: "%",
  },
  draw: (position) => {
    const pc = arterialPressure - (pressureDrop * position) / 100;
    const net = pc - oncoticPressure;
    const tone: Tone = net === 0 ? "muted" : net > 0 ? "warn" : "b";
    const direction =
      net === 0
        ? "Eşit basınç etkisi"
        : net > 0
          ? "Dokuya doğru"
          : "Damar içine doğru";
    const els: El[] = [
      T(255, 31, "Basınç (mmHg)", "c", { bold: true }),
      L(x(0), y(0), x(100), y(0), { tone: "ink", thin: true }),
      L(x(0), y(0), x(0), y(45), { tone: "ink", thin: true }),
      PL(
        [
          [x(0), y(arterialPressure)],
          [x(border), y(oncoticPressure)],
          [x(0), y(oncoticPressure)],
        ],
        { tone: "warn", fill: "warn", thin: true },
      ),
      PL(
        [
          [x(border), y(oncoticPressure)],
          [x(100), y(venousPressure)],
          [x(100), y(oncoticPressure)],
        ],
        { tone: "b", fill: "b", thin: true },
      ),
      L(x(0), y(arterialPressure), x(100), y(venousPressure), {
        tone: "warn",
        bold: true,
      }),
      L(x(0), y(oncoticPressure), x(100), y(oncoticPressure), {
        tone: "b",
        dash: true,
      }),
      C(x(position), y(pc), 5, { tone: "a", fill: "a", bold: true }),
      L(x(position), y(pc) + 6, x(position), y(0), {
        tone: "muted",
        dash: true,
      }),
      T(118, 258, "Atardamar ucu", "c", { tone: "muted" }),
      T(408, 258, "Toplardamar ucu", "c", { tone: "muted" }),
      R(123, 310, 421, 340, { tone: "b", fill: "b" }),
      T(272, 323, "Kılcal damar", "c", { tone: "b", bold: true }),
      T(271, 413, direction, "c", { tone, bold: true }),
    ];
    for (const mark of [0, 15, 25, 40]) {
      els.push(T(76, y(mark), format(mark), "w", { tone: "muted" }));
    }
    if (net > 0) els.push(A(272, 341, 272, 389, tone, { bold: true }));
    if (net < 0) els.push(A(272, 389, 272, 341, tone, { bold: true }));
    return {
      els,
      readout: [
        `Konum %${position}: ${format(pc)} − ${oncoticPressure} = ${net > 0 ? "+" : net < 0 ? "−" : ""}${format(Math.abs(net))} mmHg.`,
        net === 0
          ? "Bu azaltılmış modelde iki karşı etki dengededir."
          : `${direction} net basınç eğilimi görülür.`,
      ],
    };
  },
});
