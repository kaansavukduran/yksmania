import { earlyDevelopmentStages } from "../earlyDevelopmentTimeline";
import { B, C, L, S, T, mk } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

const locations = [67, 122, 226, 310, 413, 438, 455] as const;

function blastocyst(): El[] {
  const ring = Array.from({ length: 22 }, (_, index) => {
    const angle = index / 22 * Math.PI * 2;
    return C(243 + 56 * Math.cos(angle), 285 + 56 * Math.sin(angle), 6, { tone: "b", fill: "b" });
  });
  return [
    ...ring,
    C(208, 270, 12, { tone: "a", fill: "a" }),
    C(219, 288, 13, { tone: "a", fill: "a" }),
    C(207, 303, 12, { tone: "a", fill: "a" }),
    T(304, 282, "Sıvı boşluğu", "e", { tone: "b" }),
    L(270, 285, 306, 285, { tone: "b" }),
  ];
}

function embryoOrFetus(step: number): El[] {
  const tone = step === 5 ? "a" : "c";
  const silhouette: El[] = [
    C(249, 251, step === 5 ? 23 : 28, { tone, fill: tone, bold: true }),
    S([[240, 270], [227, 287], [232, 314], [255, 327], [274, 316], [273, 296], [257, 281]], { tone, fill: tone, bold: true }),
  ];
  if (step === 6) {
    silhouette.push(
      L(255, 290, 278, 273, { tone, bold: true }),
      L(267, 307, 294, 308, { tone, bold: true }),
    );
  }
  return silhouette;
}

export const earlyDevelopmentFigure = mk({
  caption: "Erken gelişimin sıra şeması. Üstte seçilen evrenin konumu, altta hücre veya doku görünüşü gösterilir. İlk bölünmelerde dış sınırın boyutu korunur. Sonraki evrelerin görünüşü şematiktir ve ölçekli değildir.",
  alt: "Yumurta kanalından rahme uzanan bir yol ve altta seçilen evre. Zigot, ilk bölünmeler, morula, blastosist, yerleşme, embriyo ve fetüs sırasıyla görünür.",
  h: 418,
  steps: earlyDevelopmentStages.map(stage => stage.name),
  draw: (_value, step) => {
    const stage = earlyDevelopmentStages[step];
    const els: El[] = [
      T(49, 34, "Yumurta kanalı", "e", { tone: "b", bold: true }),
      T(485, 34, "Rahim", "w", { tone: "a", bold: true }),
      S([[46, 91], [102, 63], [177, 74], [238, 96], [303, 101], [400, 106], [480, 132]], { tone: "b", open: true, bold: true }),
      S([[303, 99], [367, 79], [449, 79], [484, 96], [477, 156], [437, 178], [414, 159], [402, 116]], { tone: "a", fill: "a" }),
      C(locations[step], step < 4 ? [84, 68, 92, 101][step] : [113, 134, 153][step - 4], 9, { tone: "warn", fill: "warn", bold: true }),
      ...B(267, 196, stage.location, { w: 284, tone: "warn", text: "warn" }),
      T(247, 380, stage.name, "c", { tone: "ink", bold: true }),
    ];
    if (step < 3) {
      els.push(C(247, 281, 60, { tone: "b", bold: true }));
      if (step === 0) {
        els.push(C(247, 281, 53, { tone: "c", fill: "c" }), C(229, 275, 11, { tone: "a", fill: "a" }), C(265, 286, 11, { tone: "b", fill: "b" }));
      } else if (step === 1) {
        for (const dx of [-22, 22]) for (const dy of [-22, 22]) els.push(C(247 + dx, 281 + dy, 18, { tone: "c", fill: "c" }));
      } else {
        for (const dx of [-29, -9, 9, 29]) for (const dy of [-22, 0, 22]) els.push(C(247 + dx, 281 + dy, 10, { tone: "c", fill: "c" }));
      }
    } else if (step < 5) {
      els.push(...blastocyst());
      if (step === 4) {
        els.push(S([[149, 346], [191, 337], [242, 335], [303, 340], [357, 352]], { tone: "a", open: true, bold: true }));
        els.push(T(363, 350, "Endometriyum", "e", { tone: "a" }));
      }
    } else {
      els.push(...embryoOrFetus(step));
    }
    return { els, readout: [stage.detail] };
  },
});
