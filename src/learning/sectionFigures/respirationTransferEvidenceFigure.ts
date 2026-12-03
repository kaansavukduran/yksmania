import { ball, poly, seg, txt, v, vec, type El, type FigureDef } from "./figureKit";

export const respirationTransferFigure: FigureDef = {
  caption: "Ölçeksiz modelde piruvatın girişini ve malat-aspartat mekiğini sırayla karşılaştır.",
  alt: "Sol sitozol, sağ mitokondri matriksi. Çift çizgi mitokondri zarlarını gösterir. Piruvatın kendi molekülü taşınabilir. NADH’ın yerine malat üzerinden elektron eşdeğeri aktarımı gerçekleşir.",
  steps: ["Piruvatın girişi", "Elektron eşdeğerinin aktarımı", "İki yolu karşılaştır"],
  draw: (_value, step) => {
    const els: El[] = [
      txt(v(-3.0, 1.92), "Sitozol", "c", { bold: true }),
      txt(v(3.0, 1.92), "Matriks", "c", { bold: true }),
      txt(v(-0.56, 2.40), "Dış zar", "w", { tone: "muted", small: true }),
      txt(v(0.56, 2.40), "İç zar", "e", { tone: "muted", small: true }),
      seg(v(-0.56, -1.99), v(-0.56, 2.13), { tone: "muted", bold: true }),
      seg(v(0.56, -1.99), v(0.56, 2.13), { tone: "b", bold: true }),
      txt(v(-5.1, -2.46), " ", "c"), txt(v(5.1, 2.68), " ", "c"),
    ];
    if (step !== 1) {
      els.push(
        txt(v(-3.05, 1.28), "Piruvat", "c", { tone: "a", small: true }),
        txt(v(3.05, 1.28), "Piruvat", "c", { tone: "a", small: true }),
        vec(v(-2.19, 0.83), v(2.19, 0.83), { tone: "a", bold: true }),
        poly([v(0.39, 0.55), v(0.73, 0.55), v(0.73, 1.11), v(0.39, 1.11)],
          { tone: "a", fill: "a", thin: true }),
      );
      for (const x of [-3.43, -3.05, -2.67, 2.67, 3.05, 3.43]) {
        els.push(ball(v(x, 0.83), 0.14, "a"));
      }
    }
    if (step !== 0) {
      els.push(
        txt(v(-3.20, -0.62), "NADH → NAD⁺", "c", { tone: "warn", small: true }),
        txt(v(3.13, -0.62), "NAD⁺ → NADH", "c", { tone: "warn", small: true }),
        vec(v(-2.10, -1.24), v(2.10, -1.24), { tone: "warn", bold: true, dash: true }),
        txt(v(0, -1.91), "Malat", "c", { tone: "warn", small: true, bold: true }),
      );
    }
    return {
      els,
      readout: step === 0
        ? ["Piruvatın kendi molekülü matrikse ulaşır. Üç karbon, piruvat oksidasyonuna kadar birlikte kalır."]
        : step === 1
          ? ["Sitozolik NADH iç zarı geçmez. Malat-aspartat mekiğinde elektron eşdeğeri malatla taşınır.", "Matriksteki NAD⁺ indirgenir ve iç tarafta NADH oluşur."]
          : ["Düz ok piruvat molekülünün taşınmasını gösterir.", "Kesikli ok malat üzerinden elektron eşdeğerinin aktarılmasını gösterir. İki NADH ayrı havuzlardadır."],
    };
  },
};
