import { plateConnectionRatios } from "../plateConnectionEvidence";
import { seg, txt, v, vec, type El, type FigureDef } from "./figureKit";
import { nf, pad } from "./physicsFigures058Kit";

export const plateConnectionFigure: FigureDef = {
  caption: "Aynı levha alanı ve ortam. Aralığı değiştir, sonra üreteç bağlantısını değiştir. Alan oklarının uzunluğu ilk elektrik alanına göre ortak ölçek kullanır.",
  alt: "Solda pozitif, sağda negatif paralel levha. Alan okları soldan sağa. Alt tarafta üreteç bağlantısı ve aralığın ilk aralığa oranı.",
  steps: ["Üreteç bağlı", "Bağlantı kesik"],
  param: { label: "Aralık / ilk aralık", min: 1, max: 3, step: 0.5, init: 2 },
  draw: (gap, step) => {
    const connected = step === 0;
    const ratios = plateConnectionRatios(gap, connected);
    const left = 0;
    const right = gap * 1.4;
    const center = right / 2;
    const els: El[] = [
      seg(v(left, 0), v(left, 1.9), { tone: "warn", bold: true }),
      seg(v(right, 0), v(right, 1.9), { tone: "b", bold: true }),
      txt(v(left, 2.11), "+", "n", { tone: "warn", bold: true }),
      txt(v(right, 2.11), "−", "n", { tone: "b", bold: true }),
      seg(v(left, 2.56), v(right, 2.56), { thin: true, tone: "muted" }),
      seg(v(left, 2.47), v(left, 2.65), { thin: true, tone: "muted" }),
      seg(v(right, 2.47), v(right, 2.65), { thin: true, tone: "muted" }),
      txt(v(center, 2.74), `d = ${nf(ratios.gap, 1)} d₀`, "n", { tone: "muted", small: true }),
      ...pad(-0.7, 3.18, 4.9, -1.35),
    ];
    for (const y of [0.47, 0.96, 1.45]) {
      const halfLength = 0.46 * ratios.field;
      els.push(vec(v(center - halfLength, y), v(center + halfLength, y), { tone: "c", bold: true }));
    }
    if (connected) {
      els.push(
        seg(v(left, 0), v(left, -0.45), { thin: true }),
        seg(v(right, 0), v(right, -0.45), { thin: true }),
        seg(v(left, -0.45), v(center - 0.08, -0.45), { thin: true }),
        seg(v(right, -0.45), v(center + 0.08, -0.45), { thin: true }),
        seg(v(center - 0.08, -0.23), v(center - 0.08, -0.68), { bold: true }),
        seg(v(center + 0.08, -0.33), v(center + 0.08, -0.57), { thin: true }),
      );
    }
    els.push(txt(v(center, -0.78), connected ? "Üreteç bağlı" : "Bağlantı kesik", "s", { small: true, tone: "muted" }));
    return { els, readout: [
      connected ? "Üreteç gerilimi sabit tutar." : "Bağlantı kesik ve kaçak yok. Levhalardaki yük korunur.",
      `Alan E/E₀ = ${nf(ratios.field, 2)}, gerilim V/V₀ = ${nf(ratios.voltage, 2)}, yük Q/Q₀ = ${nf(ratios.charge, 2)}.`,
    ] };
  },
};
