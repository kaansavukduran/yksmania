import { C, L, R, S, T, mk } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

const leftLobe: [number, number][] = [[197, 102], [170, 104], [151, 133], [146, 182], [158, 211], [187, 216], [210, 190], [220, 155], [213, 116]];
const rightLobe = leftLobe.map(([x, y]): [number, number] => [524 - x, y]);
const glands: [number, number][] = [[185, 126], [174, 183], [339, 126], [350, 183]];

export const thyroidLocationFigure = mk({
  caption: "Boyun kesiti, ölçekli değil. Ön görünümde tiroidin iki lobunu, arka görünümde küçük paratiroit bezlerini seç.",
  alt: "Soluk borusu ortada, tiroit lobları iki yanında. Ön görünümde lobları birleştiren köprü, arka görünümde ise iki lobun üzerinde toplam dört küçük paratiroit işareti var.",
  h: 271,
  steps: ["Önden: tiroit", "Arkadan: paratiroit"],
  draw: (_value, step) => {
    const els: El[] = [
      S([[216, 55], [246, 37], [262, 47], [278, 37], [308, 55], [298, 91], [262, 107], [226, 91]], { tone: "muted", fill: "muted" }),
      R(232, 105, 292, 239, { tone: "muted", fill: "muted" }),
      S(leftLobe, { tone: "a", fill: "a" }),
      S(rightLobe, { tone: "a", fill: "a" }),
      L(301, 65, 365, 65, { tone: "muted", thin: true }),
      T(380, 65, "Gırtlak", "e", { bold: true }),
      L(292, 230, 358, 230, { tone: "muted", thin: true }),
      T(370, 230, "Soluk borusu", "e", { bold: true }),
    ];
    for (const y of [118, 134, 150, 166, 182, 198, 214]) {
      if (step === 1 || y < 142 || y > 191) els.push(L(235, y, 289, y, { tone: "muted", thin: true }));
    }
    if (step === 0) {
      els.push(R(195, 150, 329, 185, { tone: "a", fill: "a" }));
      els.push(L(152, 151, 105, 151, { tone: "a", thin: true }), T(94, 151, "Tiroit lobu", "w", { bold: true, tone: "a" }));
      els.push(L(261, 187, 261, 202, { tone: "a", thin: true }), T(261, 215, "İki lobun bağlantısı", "c", { bold: true, tone: "a" }));
    } else {
      for (const [x, y] of glands) els.push(C(x, y, 10, { tone: "b", fill: "b", bold: true }));
      els.push(L(350, 183, 362, 183, { tone: "b", thin: true }), T(375, 183, "Paratiroit", "e", { bold: true, tone: "b" }));
    }
    return { els, readout: [step === 0
      ? "Tiroit, gırtlağın altında ve soluk borusunun ön-yan bölümündedir. İki lobu ön tarafta bir doku köprüsü birleştirir."
      : "Paratiroit bezleri çoğunlukla tiroit loblarının arka yüzünde görülür. Şemadaki dört işaret sık görülen yerleşimi örnekler."] };
  },
});
