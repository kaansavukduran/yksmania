import type { El } from "./figureKit";
import { A, B, L, S, T, mk } from "./biologyFigures060Kit";

export const pneumoniaAlveolusFigure = mk({
  caption: "Havalanan ve sıvı biriken alveolü aynı modelde karşılaştır. Oklar oksijen geçişinin yönünü ve nasıl zorlaştığını nitel olarak gösterir.",
  alt: "Üstte alveol, altta kılcal damar. İlk durumda alveol havasından kılcala üç oksijen oku var. İkinci durumda alveolün tabanında bir sıvı tabakası ve kılcala doğru bir oksijen oku var.",
  h: 408,
  steps: ["Havalanan alveol", "Alveolde sıvı birikimi"],
  draw: (_value, step) => {
    const fluid = step === 1;
    const els: El[] = [
      S([[127, 76], [179, 64], [262, 68], [353, 66], [396, 120], [398, 213], [354, 243], [159, 242], [128, 208]], { tone: "b", fill: "b", bold: true }),
      T(262, 113, "Alveol havası", "c", { tone: "b", bold: true }),
      ...B(260, 331, "Kılcal damar", { w: 316, h: 54, tone: "warn", fill: "warn", bold: true }),
      L(137, 264, 396, 264, { tone: "muted", thin: true }),
      T(381, 292, "O₂", "c", { tone: "a", bold: true }),
    ];
    if (fluid) {
      els.push(
        S([[152, 198], [201, 185], [265, 195], [330, 184], [384, 197], [370, 228], [160, 229]], { tone: "warn", fill: "warn" }),
        T(260, 209, "Birikmiş sıvı", "c", { tone: "warn", bold: true }),
        A(260, 240, 260, 295, "a", { dash: true, bold: true }),
      );
    } else {
      for (const x of [188, 260, 332]) els.push(A(x, 165, x, 295, "a", { bold: true }));
    }
    return {
      els,
      readout: [fluid
        ? "İltihaplanmayla alveollerde sıvı ve hücreler birikebilir. Kullanılabilir hava alanı azalınca oksijenin kana geçişi güçleşebilir."
        : "Havalanan alveolden oksijen, kısmi basınç farkıyla ince sınırı geçip kılcal kana ulaşır."],
    };
  },
});
