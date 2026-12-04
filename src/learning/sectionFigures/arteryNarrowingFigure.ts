import type { El } from "./figureKit";
import { A, L, S, T, mk } from "./biologyFigures060Kit";

const narrowing = [
  {
    label: "Geçit açık",
    plaque: false,
    blocked: false,
    explanation:
      "Arter duvarları arasındaki açık boşluğa lümen denir. Kan bu boşluktan geçer.",
  },
  {
    label: "Plakla daralma",
    plaque: true,
    blocked: false,
    explanation:
      "Damar duvarındaki plak lümenin bir bölümünü kaplar. Açık kalan kısım kan geçişine izin verir.",
  },
  {
    label: "Pıhtıyla tıkanma",
    plaque: true,
    blocked: true,
    explanation:
      "Şemadaki pıhtı kalan açıklığı kapatır. Bu yoldan sonraki dokuya kan ulaşması engellenir.",
  },
];

export const arteryNarrowingFigure = mk({
  caption:
    "Arter daralmasının nitel şeması. Damar duvarındaki plak ile lümendeki pıhtı ayrı çizilir.",
  alt: "Yatay arterde önce açıklık görülür, sonra plak üst duvar boyunca içeri taşar, ardından pıhtı kalan açıklığı kapatır. Tıkanma olunca akış oku engelin önünde durur.",
  h: 334,
  steps: narrowing.map(({ label }) => label),
  draw: (_value, step) => {
    const state = narrowing[step];
    const els: El[] = [
      T(266, 39, state.label, "c", { bold: true }),
      L(59, 109, 472, 109, { tone: "warn", bold: true }),
      L(59, 233, 472, 233, { tone: "warn", bold: true }),
    ];
    if (state.plaque) {
      els.push(
        S(
          [
            [185, 110],
            [222, 114],
            [251, 154],
            [282, 163],
            [316, 141],
            [342, 111],
          ],
          { tone: "a", fill: "a", bold: true },
        ),
        T(261, 86, "Duvardaki plak", "c", { tone: "a" }),
      );
    }
    if (state.blocked) {
      els.push(
        S(
          [
            [236, 155],
            [258, 162],
            [285, 158],
            [310, 163],
            [306, 194],
            [310, 225],
            [285, 232],
            [257, 226],
            [237, 231],
            [249, 192],
          ],
          { tone: "b", fill: "b", bold: true },
        ),
        A(81, 181, 206, 181, "ink", { bold: true }),
        T(266, 288, "Pıhtı", "c", { tone: "b", bold: true }),
      );
    } else {
      els.push(
        A(83, 184, 443, 184, "ink", { bold: true }),
        T(266, 288, "Kan geçişi", "c", { bold: true }),
      );
    }
    return { els, readout: [state.explanation] };
  },
});
