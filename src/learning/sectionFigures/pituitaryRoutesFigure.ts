import { A, C, L, S, T, mk } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

const captions = [
  "İki lob hipotalamusa bir sapla bağlanır. Ön lob daha önde, arka lob daha geridedir.",
  "Hipotalamustan gelen düzenleyici maddeler portal kanla ön loba ulaşır. Ön lob hücreleri kendi hormonlarını üretir.",
  "ADH ve oksitosin hipotalamusta üretilir. Aksonla arka loba gelir, depolanır ve kana salınır.",
];

export const pituitaryRoutesFigure = mk({
  caption: "Yandan yakın görünüş, ölçekli değil. Ön solda, arka sağda. Öndeki kan yolu ile arkadaki aksonu sırayla vurgula.",
  alt: "Üstte hipotalamus, altında sap var. Ön lob solda, arka lob sağda. Seçime göre hipotalamustan ön loba portal kan damarları veya arka loba giden akson görünür.",
  h: 302,
  steps: ["Konum", "Ön lob: kan", "Arka lob: akson"],
  draw: (_value, step) => {
    const els: El[] = [
      S([[111, 58], [171, 40], [302, 43], [368, 69], [327, 108], [271, 110], [250, 133], [220, 120], [190, 108], [132, 98]], { tone: "muted", fill: "muted" }),
      S([[219, 112], [259, 116], [271, 153], [285, 185], [260, 191], [243, 159], [226, 149]], { tone: "muted", fill: "muted" }),
      S([[224, 152], [207, 161], [174, 172], [148, 200], [152, 231], [189, 245], [224, 231], [248, 200], [247, 173]], { tone: "a", fill: "a", bold: step === 1 }),
      S([[259, 171], [282, 185], [304, 198], [309, 226], [281, 245], [244, 232], [245, 207]], { tone: "b", fill: "b", bold: step === 2 }),
      T(265, 25, "Hipotalamus", "c", { bold: true }),
      T(112, 271, "Hipofizin ön lobu", "c", { tone: "a", bold: true }),
      T(386, 271, "Hipofizin arka lobu", "c", { tone: "b", bold: true }),
      L(181, 242, 143, 255, { tone: "a", thin: true }),
      L(286, 242, 346, 255, { tone: "b", thin: true }),
    ];
    if (step === 1) {
      els.push(C(192, 96, 9, { tone: "warn", fill: "warn" }));
      els.push(S([[192, 96], [201, 111], [216, 133], [215, 156], [190, 188], [185, 216]], { open: true, tone: "warn", bold: true }));
      els.push(A(186, 194, 184, 214, "warn"));
      els.push(T(192, 140, "Portal kan", "w", { tone: "warn", bold: true }));
    }
    if (step === 2) {
      els.push(C(279, 88, 9, { tone: "ink", fill: "ink" }));
      els.push(S([[279, 88], [261, 124], [269, 157], [280, 185], [285, 216]], { open: true, tone: "ink", bold: true }));
      els.push(A(284, 198, 285, 216, "ink"));
      els.push(T(310, 159, "Akson", "e", { bold: true }));
    }
    return { els, readout: [captions[step]] };
  },
});
