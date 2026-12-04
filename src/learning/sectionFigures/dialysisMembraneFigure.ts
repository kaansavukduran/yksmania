import { A, C, L, R, T, mk } from "./biologyFigures060Kit";

const ureaTotal = 10;
const bloodProteinCount = 4;

export const dialysisMembraneFigure = mk({
  caption: "Öğretim modeli eşit hacimli, kapalı iki bölmeyi karşılaştırır. İlk adımda derişim farkını, ikinci adımda ürenin iki yanda eşit derişime ulaşmasını gör.",
  alt: "Ortada kesikli çizgili zar, solda kan, sağda diyaliz sıvısı. Küçük daireler üreyi, sol alt sıradaki büyük kareler proteinleri gösterir. İki adımda üre yeniden dağılır, proteinler kan tarafında kalır.",
  h: 448,
  steps: ["Başlangıç", "Yayılma dengesi"],
  draw: (_value, step) => {
    const bloodUrea = step === 0 ? 8 : ureaTotal / 2;
    const fluidUrea = ureaTotal - bloodUrea;
    const ureaDots = (count: number, x: number) =>
      Array.from({ length: count }, (_, i) =>
        C(x + (i % 4) * 39, 153 + Math.floor(i / 4) * 46, 8, { tone: "c", fill: "c" }));
    return {
      els: [
        R(28, 104, 228, 328, { tone: "b", fill: "b" }),
        R(304, 104, 504, 328, { tone: "a", fill: "a" }),
        L(266, 100, 266, 334, { dash: true, tone: "ink", bold: true }),
        T(128, 56, "Kan tarafı", "c", { bold: true }),
        T(404, 56, "Diyaliz sıvısı", "c", { bold: true }),
        T(266, 366, "Seçici zar", "c", { bold: true }),
        ...ureaDots(bloodUrea, 65),
        ...ureaDots(fluidUrea, 341),
        ...Array.from({ length: bloodProteinCount }, (_, i) =>
          R(54 + i * 39, 278, 76 + i * 39, 300, { tone: "warn", fill: "warn" })),
        ...(step === 0
          ? [A(230, 238, 302, 238, "c", { bold: true })]
          : [A(230, 225, 301, 225, "c", { thin: true }), A(301, 252, 230, 252, "c", { thin: true })]),
        T(128, 412, `Üre: ${bloodUrea}`, "c", { bold: true, tone: "c" }),
        T(404, 412, `Üre: ${fluidUrea}`, "c", { bold: true, tone: "c" }),
      ],
      readout: [
        step === 0
          ? "Eşit hacimlerde kan tarafında üre daha çoktur. Ok, ilk net geçiş yönünü gösterir."
          : "Eşit hacimlerde üre derişimi eşitlendi. İki yönlü hareket sürer ve net geçiş sıfır olur.",
        `İki bölmede toplam ${ureaTotal} üre birimi var. Dört büyük protein baştan sona kan tarafında.`,
      ],
    };
  },
});
