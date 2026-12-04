import type { El } from "./figureKit";
import { A, C, L, S, T, mk } from "./biologyFigures060Kit";

export const clotStages = [
  {
    label: "Damar duvarı zedelenir",
    text: "Endotel aralanır ve altındaki kolajen açığa çıkar. Alttaki alyuvarlar damar boşluğunda gösterilir.",
  },
  {
    label: "Trombositler tutunur",
    text: "Megakaryositlerden ayrılmış trombositler hasarlı bölgeye tutunur, etkinleşir ve geçici bir tıkaç oluşturur.",
  },
  {
    label: "Trombin oluşur",
    text: "Etkinleşen pıhtılaşma faktörleri protrombinden trombin oluşmasına aracılık eder. Kalsiyum birçok aşamada rol oynar; K vitamini bazı faktörlerin işlevsel hâle gelmesinde gereklidir.",
  },
  {
    label: "Fibrin ağı güçlendirir",
    text: "Trombin, çözünür fibrinojeni fibrine çevirir. Fibrin iplikleri tıkacın çevresinde ağ kurar ve tıkacı sağlamlaştırır.",
  },
];

export const clotFormationFigure = mk({
  caption:
    "Zedelenen damarın şeması. Sırasıyla hasarlı bölgeyi, trombosit tıkacını, trombin oluşumunu ve fibrin ağını izle.",
  alt: "Üst damar duvarının ortasında bir açıklık var. Alyuvarlar damar boşluğunda, trombositler açıklıkta. Son adımda fibrin iplikleri açıklığın çevresini sarar.",
  h: 359,
  steps: clotStages.map(({ label }) => label),
  draw: (_value, step) => {
    const els: El[] = [
      L(62, 99, 220, 99, { tone: "warn", bold: true }),
      L(315, 99, 470, 99, { tone: "warn", bold: true }),
      L(62, 217, 470, 217, { tone: "warn", bold: true }),
      T(266, 37, clotStages[step].label, "c", { bold: true }),
      T(90, 248, "Damar boşluğu", "e", { tone: "warn" }),
    ];
    for (const [x, y] of [
      [142, 167],
      [184, 133],
      [354, 169],
      [399, 145],
    ])
      els.push(C(x, y, 11, { tone: "warn", fill: "warn" }));
    if (step === 0) {
      els.push(
        S(
          [
            [221, 103],
            [236, 114],
            [255, 106],
            [282, 114],
            [311, 102],
          ],
          { tone: "a", open: true, bold: true },
        ),
        A(265, 181, 265, 121, "a"),
        T(235, 196, "Kolajen", "e", { tone: "a", bold: true }),
      );
    } else {
      for (const [x, y] of [
        [234, 110],
        [251, 96],
        [270, 107],
        [290, 98],
        [307, 111],
        [255, 122],
        [281, 127],
      ])
        els.push(C(x, y, 6, { tone: "b", fill: "b", bold: true }));
      els.push(
        T(237, 176, "Tıkaç", "e", { tone: "b", bold: true }),
        A(265, 159, 265, 133, "b"),
      );
    }
    if (step === 2)
      els.push(
        T(147, 312, "Protrombin", "c"),
        A(212, 312, 308, 312, "b"),
        T(371, 312, "Trombin", "c", { tone: "b", bold: true }),
      );
    if (step === 3) {
      for (let i = 0; i < 4; i += 1) {
        els.push(
          L(218 + 23 * i, 95, 253 + 21 * i, 142, { tone: "a", thin: true }),
          L(241 + 22 * i, 91, 221 + 21 * i, 135, { tone: "a", thin: true }),
        );
      }
      els.push(
        T(147, 312, "Fibrinojen", "c"),
        A(211, 312, 305, 312, "a"),
        T(369, 312, "Fibrin ağı", "c", { tone: "a", bold: true }),
      );
    }
    return { els, readout: [clotStages[step].text] };
  },
});
