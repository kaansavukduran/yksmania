import { L, R, T, mk } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

const sheaths = [[63, 168], [190, 347], [369, 469]] as const;

export const myelinComparisonFigure = mk({
  caption: "İki akson aynı şematik ölçekte. Üst ve alt sıradaki normal boğumu, sonra alt sıradaki geniş hasarlı alanı seç.",
  alt: "Üstte üç miyelin kılıfı olan akson var. Altta orta kılıfın bir bölümü açıkta kalmış. Olağan küçük aralıklar iki aksonda da aynı yerde.",
  h: 293,
  picks: [
    { label: "Normal boğum", title: "Ranvier boğumu", detail: ["İki kılıf arasındaki doğal aralıktır. Üst ve alt şemada küçük aralık aynı yerdedir."] },
    { label: "Miyelin hasarı", title: "Hasarlı örtü bölgesi", detail: ["Alt sırada önceden örtülü alanın bir bölümü açığa çıkmış. Bu değişim iletimi yavaşlatabilir veya kesintiye uğratabilir."] },
  ],
  draw: (_value, _step, pick) => {
    const els: El[] = [
      T(266, 31, "Sağlam örtü", "c", { bold: true }),
      T(266, 137, "Miyelin örtüsünde hasar", "c", { bold: true }),
      R(40, 67, 491, 87, { tone: "ink", fill: "muted" }),
      R(40, 173, 491, 193, { tone: "ink", fill: "muted" }),
      T(144, 246, "Normal boğum", "c", { pick: 0, bold: pick === 0 }),
      T(385, 246, "Miyelin hasarı", "c", { pick: 1, bold: pick === 1 }),
    ];
    for (const [left, right] of sheaths) {
      els.push(R(left, 51, right, 103, { tone: "c", fill: "c" }));
    }
    for (const [left, right] of [[63, 168], [190, 218], [315, 347], [369, 469]]) {
      els.push(R(left, 157, right, 209, { tone: "c", fill: "c" }));
    }
    if (pick === 0) {
      for (const y of [77, 183]) els.push(R(169, y - 34, 189, y + 34, { tone: "a", dash: true, bold: true }));
    }
    if (pick === 1) {
      els.push(R(219, 148, 314, 219, { tone: "warn", dash: true, bold: true }));
      els.push(L(266, 220, 266, 255, { tone: "warn" }), T(266, 276, "Açıkta kalan bölüm", "c", { tone: "warn", bold: true }));
    }
    return { els, readout: ["Her iki satırda akson süreklidir. Değişen, alt satırda orta miyelin kılıfının bir parçasıdır."] };
  },
});
