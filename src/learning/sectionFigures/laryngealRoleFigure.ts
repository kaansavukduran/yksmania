import type { El } from "./figureKit";
import { C, L, S, T, mk } from "./biologyFigures060Kit";

const states = [
  { label: "Sessiz soluk", detail: "Soluk alıp verirken ses kıvrımları aralanır. Hava aradaki açıklıktan geçer." },
  { label: "Ses çıkarma", detail: "Ses kıvrımları birbirine yaklaşır. Akciğerlerden çıkan hava kıvrımların titreşmesine katkı verir." },
];

export const laryngealRoleFigure = mk({
  caption: "Ses kıvrımlarının iki durumunu gösteren nitel model. Gırtlağa yukarıdan bak.",
  alt: "İki ses kıvrımı boğaz açıklığının karşılıklı kenarlarındadır. Solukta aradaki açıklık geniştir. Ses çıkarmada kıvrımlar birbirine yaklaşır.",
  h: 335,
  steps: states.map(({label}) => label),
  draw: (_value, step) => {
    const inner = step === 0 ? 64 : 11;
    const center = 266;
    const els: El[] = [
      S([[266, 42], [172, 62], [141, 146], [161, 229], [266, 266], [371, 229], [391, 146], [359, 62]], { tone: "muted", bold: true }),
      S([[249, 81], [165, 129], [159, 178], [235, 228], [center - inner, 165]], { tone: "b", fill: "b", bold: true }),
      S([[283, 81], [367, 129], [373, 178], [297, 228], [center + inner, 165]], { tone: "b", fill: "b", bold: true }),
      T(266, 304, states[step].label, "c", { bold: true }),
    ];
    if (step === 0) {
      els.push(C(266, 164, 9, { tone: "a", fill: "a", bold: true }));
      els.push(T(266, 240, "Geniş açıklık", "c", { tone: "a", bold: true }));
    } else {
      els.push(L(249, 119, 262, 105, { tone: "warn", bold: true }));
      els.push(L(283, 119, 270, 105, { tone: "warn", bold: true }));
      els.push(T(266, 17, "Kıvrımlar yaklaşır", "c", { tone: "warn", bold: true }));
    }
    return { els, readout: [states[step].detail] };
  },
});
