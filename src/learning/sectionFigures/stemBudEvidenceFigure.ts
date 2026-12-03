import { C, L, PL, T, lead, mk } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

export const stemBudEvidenceFigure = mk({
  alt: "Dik duran bir dalın üç görünümü. Önce tepe ve yaprak koltuğu gösterilir. Sonra gövdeyi çevreleyen iki pul izi halkası işaretlenir. Son görünümde yaprak izi bir düğümde tek başına görünür.",
  caption: "Tomurcuk izi ve yaprak izi iki ayrı yapı. Model, her yıl bir belirgin büyüme dönemi yaşayan örnek bir dalı gösterir. Çizim ölçekli değildir.",
  h: 300,
  steps: ["Tepe ve yaprak koltuğu", "İki pul izi arası", "Düğümde yaprak izi"],
  draw: (_value, step) => {
    const axis: El[] = [
      L(149, 278, 149, 47, { tone: "c", bold: true }),
      L(161, 278, 161, 47, { tone: "c", bold: true }),
      L(149, 278, 161, 278, { tone: "c" }),
    ];
    if (step === 0) {
      return {
        els: [
          ...axis,
          C(155, 37, 13, { tone: "a", fill: "a" }),
          PL([[142, 39], [152, 32], [163, 39]], { tone: "ink" }),
          L(161, 143, 224, 124, { tone: "c", bold: true }),
          L(161, 222, 104, 198, { tone: "c", bold: true }),
          C(170, 127, 7, { tone: "b", fill: "b" }),
          ...lead(156, 28, 221, 23, "tepe tomurcuğu", "a", true),
          ...lead(150, 34, 117, 57, "pullar", "ink"),
          ...lead(170, 127, 249, 103, "koltuk tomurcuğu", "b", true),
          ...lead(223, 124, 244, 153, "yaprak sapı", "ink"),
        ],
        readout: ["Tepe tomurcuğunu koruyan pullar açılır. Yanal tomurcuk yaprağın bağlandığı açının içinde bulunur."],
      };
    }
    if (step === 1) {
      const rings = [106, 192];
      return {
        els: [
          ...axis,
          ...rings.flatMap(y => [L(144, y, 167, y, { tone: "a", bold: true }), L(146, y + 5, 165, y + 5, { tone: "a" })]),
          ...lead(163, 106, 218, 97, "pul izi", "a", true),
          ...lead(163, 192, 218, 199, "pul izi", "a", true),
          T(281, 69, "son büyüme", "e", { tone: "ink" }),
          T(281, 151, "önceki dönem", "e", { tone: "ink" }),
          T(281, 246, "daha eski", "e", { tone: "ink" }),
          L(257, 106, 257, 192, { tone: "b", bold: true }),
          L(251, 106, 263, 106, { tone: "b" }),
          L(251, 192, 263, 192, { tone: "b" }),
        ],
        readout: ["İki pul izi halkasının arasında burada bir büyüme dönemi vardır. En taze bölüm, üstteki izin üzerinde uzanır."],
      };
    }
    return {
      els: [
        ...axis,
        L(161, 126, 211, 84, { tone: "c", bold: true }),
        C(211, 84, 7, { tone: "b", fill: "b" }),
        C(155, 180, 6, { tone: "b", fill: "b" }),
        ...lead(212, 85, 250, 82, "yan dal", "c", true),
        ...lead(154, 180, 223, 175, "yaprak izi", "b", true),
        ...lead(149, 180, 120, 213, "düğüm", "ink"),
      ],
      readout: ["Yaprak düşünce düğümde küçük bir iz kalır. Yaprak izi, dalı çevreleyen pul izi halkasından daha yereldir."],
    };
  },
});
