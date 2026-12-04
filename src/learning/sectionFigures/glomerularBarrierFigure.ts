import type { El } from "./figureKit";
import { A, B, C, L, R, T, mk } from "./biologyFigures060Kit";

export const glomerularBarrierFigure = mk({
  caption: "Nitel modelde kan ile Bowman aralığı arasındaki üç katmanı gör. Su ve küçük maddeler ile büyük yapıların yolunu karşılaştır.",
  alt: "Üstte kan, altta Bowman aralığı. Aralarında delikli endotel, bazal membran ve podosit ayakları var. Küçük madde oku aşağı geçiyor. Büyük yapı kan tarafında kalıyor.",
  h: 452,
  steps: ["Su ve küçük maddeler", "Hücreler ve büyük proteinler"],
  draw: (_value, step) => {
    const small = step === 0;
    const els: El[] = [
      ...B(266, 41, "Kan", { w: 308, h: 44, tone: "warn", fill: "warn", bold: true }),
      T(266, 142, "Pencereli endotel", "c", { bold: true }),
      T(266, 228, "Bazal membran", "c", { bold: true }),
      T(266, 322, "Podosit ayakları", "c", { bold: true }),
      R(94, 247, 473, 262, { tone: "b", fill: "b", bold: true }),
      ...B(266, 411, "Bowman aralığı", { w: 308, h: 47, tone: "c", fill: "c", bold: true }),
    ];
    for (const x of [94, 160, 226, 292, 358, 424]) {
      els.push(R(x, 165, x + 49, 182, { tone: "a", fill: "a", bold: true }));
      els.push(R(x + 4, 344, x + 43, 365, { tone: "warn", fill: "warn" }));
    }
    if (small) {
      els.push(
        C(415, 105, 8, { tone: "c", fill: "c", bold: true }),
        A(415, 121, 415, 389, "c", { bold: true }),
        T(390, 105, "Küçük madde", "w", { tone: "c", bold: true }),
      );
    } else {
      els.push(
        C(415, 104, 18, { tone: "warn", fill: "warn", bold: true }),
        L(415, 125, 415, 146, { tone: "warn", bold: true }),
        L(405, 146, 425, 146, { tone: "warn", bold: true }),
        T(400, 104, "Büyük yapı", "w", { tone: "warn", bold: true }),
      );
    }
    return { els, readout: [small
      ? "Su, iyonlar ve bağlanmamış küçük çözünenler basıncın katkısıyla süzüntüye geçebilir. Üç yapı birlikte filtrasyon sınırını oluşturur."
      : "Kan hücreleri ve büyük plazma proteinlerinin çoğu kanda kalır. Süzüntü, kanın olduğu gibi Bowman aralığına aktarılmasıyla oluşmaz."] };
  },
});
