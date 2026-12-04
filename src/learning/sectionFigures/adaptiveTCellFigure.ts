import type { El } from "./figureKit";
import { A, C, L, T, mk } from "./biologyFigures060Kit";

export const adaptiveTCellFigure = mk({
  caption:
    "T hücrelerinin iki görevini gösteren şema. Yardımcı T hücresinin düzenleyici sinyalini ve sitotoksik T hücresinin hedefle temasını karşılaştır.",
  alt: "İlk adımda yardımcı T hücresinden başka bir bağışıklık hücresine sinyal gider. İkinci adımda sitotoksik T hücresi, yüzeyinde uygun antijen parçasını sergileyen hedefle temas eder.",
  h: 291,
  steps: ["Yardımcı T hücresi", "Sitotoksik T hücresi"],
  draw: (_value, step) => {
    const helper = step === 0;
    const left = helper ? 121 : 206;
    const right = helper ? 409 : 326;
    const targetTone = helper ? "c" : "warn";
    const els: El[] = [
      C(left, 145, 58, { tone: "b", fill: "b", bold: true }),
      C(right, 145, 58, { tone: targetTone, fill: targetTone, bold: true }),
      T(119, 51, helper ? "Yardımcı T" : "Sitotoksik T", "c", { tone: "b", bold: true }),
      T(409, 51, helper ? "Bağışıklık hücresi" : "Hedef hücre", "c", { tone: targetTone, bold: true }),
    ];
    if (helper) {
      for (const x of [203, 235, 267]) els.push(C(x, 145, 6, { tone: "a", fill: "a" }));
      els.push(A(280, 145, 343, 145, "a", { bold: true }));
      els.push(T(266, 247, "Düzenleyici sinyal", "c", { tone: "a", bold: true }));
    } else {
      els.push(C(267, 145, 7, { tone: "warn", fill: "warn", bold: true }));
      els.push(L(267, 154, 267, 215, { tone: "warn", thin: true }));
      els.push(T(266, 247, "Sunulan parça ve temas", "c", { tone: "warn", bold: true }));
    }
    return {
      els,
      readout: [helper
        ? "Yardımcı T hücresinin sinyalleri diğer bağışıklık hücrelerinin yanıtını düzenleyebilir."
        : "Sitotoksik T hücresi, yüzeyinde uygun antijen parçasını sergileyen hedefi tanıyıp programlı hücre ölümüne yöneltebilir."],
    };
  },
});
