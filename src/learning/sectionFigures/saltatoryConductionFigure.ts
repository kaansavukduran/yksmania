import { A, C, L, R, T, mk } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

const nodes = [95, 255, 415];

export const saltatoryConductionFigure = mk({
  caption: "Özgün şema, ölçekli değil. Adım değişince etkin Ranvier boğumu değişir. Ok akson içindeki yerel akımı gösterir.",
  alt: "Tek aksonun çevresinde iki miyelin kılıfı ve aralarında üç açık boğum. Adımlarda birinci, ikinci ve üçüncü boğum sırasıyla etkinleşir. Akson içindeki ok etkin boğumdan bir sonraki boğuma uzanır.",
  h: 245,
  steps: ["1. boğum", "2. boğum", "3. boğum"],
  draw: (_value, step) => {
    const active = nodes[step];
    const next = nodes[step + 1];
    const els: El[] = [
      R(46, 108, 464, 144, { tone: "ink" }),
      R(111, 90, 239, 162, { tone: "c", fill: "c" }),
      R(271, 90, 399, 162, { tone: "c", fill: "c" }),
      T(175, 70, "Miyelin", "c", { tone: "c", bold: true }),
      T(335, 70, "Miyelin", "c", { tone: "c", bold: true }),
      C(active, 106, 8, { tone: "warn", fill: "warn" }),
      L(active, 174, active, 191, { tone: "warn" }),
      T(active, 208, "Etkin boğum", "c", { tone: "warn", bold: true }),
    ];
    nodes.forEach((x, index) => els.push(T(x, 38, `${index + 1}`, "c", { tone: index === step ? "warn" : "ink", bold: true })));
    if (next !== undefined) els.push(A(active + 11, 126, next - 11, 126, "a", { bold: true }));
    return {
      els,
      readout: [
        `${step + 1}. boğumda aksiyon potansiyeli oluşur.`,
        next === undefined
          ? "Burada çizim sona erer. Daha ileride başka bir boğum varsa süreç onunla sürer."
          : `Yerel akım aksonun içinden ${step + 2}. boğuma doğru ilerler. Sonraki boğum eşiğe ulaştığında etkinleşir.`,
      ],
    };
  },
});
