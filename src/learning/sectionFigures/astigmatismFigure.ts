import { C, L, T, mk } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

export const astigmatismFigure = mk({
  caption: "İki doğrultu için ayrı ışın kesiti. Aynı gözün kırma gücü bu iki doğrultuda farklı olabilir. Çizim klinik ölçüm veya gözlük reçetesi değildir.",
  alt: "Solda yatay, sağda dik doğrultunun ışınları gösterilir. İlk adımda odaklardan biri retina önünde, diğeri retina çizgisindedir. İkinci adımda örnek düzeltme odakları aynı düzleme taşır.",
  h: 320,
  steps: ["İki farklı odak", "Örnek silindirik düzeltme"],
  draw: (_value, step) => {
    const corrected = step === 1;
    const els: El[] = [];
    for (const [i, origin] of [0, 266].entries()) {
      const lens = origin + 81;
      const retina = origin + 213;
      const focus = corrected || i === 1 ? retina : origin + 158;
      els.push(T(origin + 132, 48, i === 0 ? "Yatay doğrultu" : "Dik doğrultu", "c", { bold: true }));
      els.push(L(lens, 91, lens, 235, { tone: "a", bold: true }), T(lens, 258, "Göz", "c", { tone: "a" }));
      els.push(L(retina, 91, retina, 235, { tone: "b", bold: true }), T(retina, 258, "Retina", "c", { tone: "b" }));
      for (const y of [120, 206]) {
        els.push(L(origin + 20, y, lens, y, { tone: "warn", thin: true }), L(lens, y, focus, 163, { tone: "warn", thin: true }));
        if (focus !== retina) {
          const yAtRetina = 163 + (163 - y) * (retina - focus) / (focus - lens);
          els.push(L(focus, 163, retina, yAtRetina, { tone: "warn", dash: true }));
        }
      }
      els.push(C(focus, 163, 5, { tone: "warn", fill: "warn" }));
    }
    return { els, readout: [corrected
      ? "Bu idealize örnekte uygun yönsel düzeltme iki doğrultunun odağını retina düzleminde birleştirir."
      : "Kırma gücü doğrultuya göre değiştiğinde odaklar aynı yerde oluşmaz. Bu örnekte yatay doğrultunun odağı retina önünde, dik doğrultunun odağı retinadadır."] };
  },
});
