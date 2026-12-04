import { A, C, L, R, S, T, mk } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

export const retinalLayersFigure = mk({
  caption: "Retinanın büyütülmüş katman şeması. Sol gözün içine, sağ pigment tabakasına bakar. Işık ile sinirsel bilginin yönünü ayrı izle.",
  alt: "Soldan sağa gangliyon hücreleri, bipolar hücreler, çubuk ve koni hücreleri ile pigment tabakası. Işık soldan sağa fotoreseptörlere ulaşır. Sinirsel bilgi bu hücrelerden sola doğru gangliyon hücrelerine iletilir.",
  h: 325,
  steps: ["Işık fotoreseptörlere ulaşır", "Sinyal optik sinire iletilir"],
  draw: (_value, step) => {
    const signal = step === 1;
    const els: El[] = [
      R(411, 110, 442, 234, { tone: "muted", fill: "muted" }),
      T(117, 88, "Gangliyon", "c", { tone: "b", bold: true }),
      T(231, 88, "Bipolar", "c", { tone: "b", bold: true }),
      T(349, 88, "Fotoreseptör", "c", { tone: "a", bold: true }),
      T(430, 260, "Pigment", "c", { tone: "muted" }),
    ];
    for (const y of [135, 181, 228]) {
      els.push(C(116, y, 13, { tone: "b", fill: "b", bold: signal }), C(231, y, 9, { tone: "b", fill: "b" }));
      els.push(L(130, y, 219, y, { thin: true, tone: "b" }), L(243, y, 297, y, { thin: true, tone: "a" }));
      els.push(L(40, y, 101, y, { thin: true, tone: "b", dash: !signal }));
      if (y === 181) {
        els.push(S([[299, y - 11], [334, y - 13], [381, y], [334, y + 13], [299, y + 11]], { tone: "a", fill: "a", bold: !signal }));
      } else {
        els.push(R(299, y - 6, 381, y + 6, { tone: "a", fill: "a", bold: !signal }));
      }
    }
    els.push(T(348, 157, "Çubuk", "c", { tone: "a" }), T(350, 207, "Koni", "c", { tone: "a" }));
    if (signal) {
      els.push(A(377, 276, 113, 276, "b", { bold: true }), A(111, 276, 49, 276, "b", { bold: true }));
      els.push(T(212, 306, "Optik sinire bilgi", "c", { tone: "b", bold: true }));
    } else {
      els.push(A(49, 46, 377, 46, "warn", { bold: true }));
      els.push(T(200, 25, "Gözün içinden ışık", "c", { tone: "warn", bold: true }));
    }
    return { els, readout: [signal
      ? "Fotoreseptör yanıtı, bipolar hücrelere ve ardından gangliyon hücrelerine aktarılır. Gangliyon aksonlarındaki aksiyon potansiyelleri optik sinire gider."
      : "Işık retinanın iç katmanlarından geçer ve pigment tabakasına yakın çubuk ve konilere ulaşır. Koni ve çubuklar farklı koşullarda görmeye katkı sağlar."] };
  },
});
