import type { El } from "./figureKit";
import { A, L, S, T, mk } from "./biologyFigures060Kit";

const kidneyShape = (cx: number, cy: number, inward: 1 | -1) =>
  [[-67, -81], [-14, -75], [26, -36], [11, 1], [29, 44], [-17, 79], [-64, 62], [-85, 5]]
    .map(([x, y]): [number, number] => [cx + inward * x, cy + y]);

export const urinaryTractFigure = mk({
  caption: "Önden görünümdeki nitel modelde sağ böbrek çizimin solunda ve biraz aşağıda. Kan ve idrar yolunu ayrı aç.",
  alt: "İki böbrek ortadaki damarlara ve ayrı üreterlere bağlanıyor. Üreterler aşağıdaki mesanede birleşiyor. Üretra mesaneden dışarı uzanıyor.",
  h: 476,
  steps: ["İdrar yolu", "Kan yolu"],
  draw: (_value, step) => {
    const urine = step === 0;
    const right = 190;
    const left = 166;
    const els: El[] = [
      S(kidneyShape(146, right, 1), { tone: "b", fill: "b", bold: true }),
      S(kidneyShape(386, left, -1), { tone: "b", fill: "b", bold: true }),
      T(111, 73, "Sağ böbrek", "c", { tone: "b", bold: true }),
      T(421, 51, "Sol böbrek", "c", { tone: "b", bold: true }),
    ];
    if (urine) {
      els.push(
        S([[162, 215], [179, 266], [208, 315], [236, 365]], { open: true, tone: "c", bold: true }),
        S([[373, 191], [351, 250], [321, 313], [297, 365]], { open: true, tone: "c", bold: true }),
        A(224, 340, 237, 364, "c", { bold: true }),
        A(310, 339, 297, 364, "c", { bold: true }),
        T(156, 314, "Üreter", "c", { tone: "c", bold: true }),
        T(376, 298, "Üreter", "c", { tone: "c", bold: true }),
        S([[218, 371], [266, 353], [314, 371], [301, 415], [266, 426], [229, 415]], { tone: "c", fill: "c", bold: true }),
        T(266, 391, "Mesane", "c", { tone: "c", bold: true }),
        A(266, 428, 266, 459, "c", { bold: true }),
        T(330, 455, "Üretra", "c", { tone: "c", bold: true }),
      );
    } else {
      els.push(
        L(251, 58, 251, 308, { tone: "warn", bold: true }),
        L(278, 58, 278, 308, { tone: "a", bold: true, dash: true }),
        A(251, 173, 176, 177, "warn", { bold: true }),
        A(251, 152, 355, 145, "warn", { bold: true }),
        A(174, 195, 278, 199, "a", { bold: true, dash: true }),
        A(355, 166, 278, 174, "a", { bold: true, dash: true }),
        T(125, 346, "Atardamar", "c", { tone: "warn", bold: true }),
        T(402, 346, "Toplardamar", "c", { tone: "a", bold: true }),
        T(125, 390, "Böbreğe gelir", "c", { tone: "warn" }),
        T(402, 390, "Böbrekten çıkar", "c", { tone: "a" }),
      );
    }
    return { els, readout: [urine
      ? "İdrar her böbrekten kendi üreterine geçer. İki üreter mesaneye açılır. Üretra mesaneden dışarı çıkan tek yoldur."
      : "Atardamar kanı iki böbreğe getirir. Toplardamarlar kanı böbreklerden dolaşıma geri götürür. İdrar bu damarlardan taşınmaz."] };
  },
});
