import type { El } from "./figureKit";
import { A, C, L, S, T, mk } from "./biologyFigures060Kit";

const views = [
  { label: "Açık hava yolu", readout: "Bronşiyolün iç açıklığı geniştir. Hava akımı için açık bir yol bulunur." },
  { label: "Hava yolu daralması", readout: "Astım örneğinde bronşiyolün düz kası kasılabilir. Duvarın şişmesi ve mukus artışı da iç açıklığı daraltabilir. Aynı basınç farkında akıma karşı direnç artar." },
  { label: "Alveol duvarı kaybı", readout: "Amfizemde alveoller arasındaki bazı bölmeler yıkılmıştır. Daha büyük birleşik boşluklara rağmen gaz değişimi yüzeyi azalır. Elastik geri çekilme de zayıflayabilir." },
];

export const airwayDiseaseFigure = mk({
  caption: "Bronşiyol açıklığını ve alveol duvarlarını ayrı karşılaştır. Şema uzaklıkları yaklaşık gösterir.",
  alt: "İlk iki adımda bir bronşiyol kesiti ve farklı genişlikte iç boşluk. Üçüncü adımda normal alveollerin bölme çizgileri ile amfizemde daha büyük birleşik boşluk karşılaştırılıyor.",
  h: 390,
  steps: views.map(({ label }) => label),
  draw: (_value, step) => {
    const els: El[] = [];
    if (step < 2) {
      const narrowed = step === 1;
      const gap = narrowed ? 39 : 76;
      els.push(
        C(266, 184, 104, { tone: "warn", fill: "warn", bold: true }),
        C(266, 184, gap, { tone: "b", fill: "b", bold: true }),
        T(266, 54, "Bronşiyol kesiti", "c", { bold: true }),
        T(266, 184, "Lümen", "c", { tone: "b", bold: true }),
        L(364, 145, 400, 119, { tone: "warn", thin: true }),
        T(402, 104, "Düz kas", "c", { tone: "warn", bold: true }),
      );
      if (narrowed) {
        els.push(
          S([[236, 195], [248, 221], [276, 220], [296, 201], [271, 211], [251, 207]], { tone: "c", fill: "c" }),
          A(307, 258, 293, 222, "c", { thin: true }),
          T(333, 278, "Mukus", "c", { tone: "c", bold: true }),
        );
      }
      els.push(T(266, 341, narrowed ? "Daha dar hava geçidi" : "Havanın geçtiği açık boşluk", "c", { bold: true }));
    } else {
      for (const [cx, impaired] of [[141, false], [391, true]] as const) {
        els.push(S([[cx - 96, 140], [cx - 70, 108], [cx, 111], [cx + 74, 115], [cx + 92, 168], [cx + 82, 241], [cx + 17, 260], [cx - 51, 245], [cx - 93, 216]], {
          tone: impaired ? "warn" : "b",
          fill: impaired ? "warn" : "b",
          bold: true,
        }));
        if (!impaired) {
          els.push(L(cx - 48, 116, cx - 48, 245, { tone: "b", bold: true }));
          els.push(L(cx + 35, 114, cx + 35, 255, { tone: "b", bold: true }));
          els.push(L(cx - 95, 183, cx + 90, 184, { tone: "b", bold: true }));
        }
        els.push(T(cx, 298, impaired ? "Duvar kaybı" : "Sağlam bölmeler", "c", { bold: true }));
      }
    }
    return { els, readout: [views[step].readout] };
  },
});
