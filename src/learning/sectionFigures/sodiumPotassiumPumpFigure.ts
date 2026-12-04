import { A, B, C, L, R, S, T, mk } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

const slots = [
  { name: "Na⁺ bağlanır", position: "inside", sodium: true, potassium: false, phosphate: false, note: "Hücre içindeki üç Na⁺ pompanın içe açık bölgesine bağlanır." },
  { name: "Na⁺ hücre dışına çıkar", position: "outside", sodium: true, potassium: false, phosphate: true, note: "ATP’den pompaya fosfat aktarılır. Pompa dışa açılır ve üç Na⁺ hücre dışına bırakılır." },
  { name: "K⁺ bağlanır", position: "outside", sodium: false, potassium: true, phosphate: true, note: "Hücre dışından iki K⁺ pompanın dışa açık bölgesine bağlanır." },
  { name: "K⁺ hücre içine girer", position: "inside", sodium: false, potassium: true, phosphate: false, note: "Fosfat ayrılınca pompa içe dönük biçimine gelir. İki K⁺ hücre içine bırakılır." },
] as const;

export const sodiumPotassiumPumpFigure = mk({
  caption: "Bir pompa çevriminin modeli. Üstte hücre dışı, altta hücre içi var. Her adımda pompanın açıldığı yönü ve iyonları say. Çizim iyonların sayısını gösterir.",
  alt: "Hücre zarında bir taşıyıcı pompa. Pompa üç sodyum iyonunu içten dışa, iki potasyum iyonunu dıştan içe taşır. Fosfatın bağlanması ve ayrılması pompanın açıldığı yönü değiştirir.",
  h: 310,
  steps: slots.map(({ name }) => name),
  draw: (_value, step) => {
    const current = slots[step];
    const inside = current.position === "inside";
    const ionY = [219, 70, 92, 230][step];
    const els: El[] = [
      R(46, 123, 486, 182, { tone: "muted", fill: "muted" }),
      L(40, 151, 492, 151, { tone: "muted", thin: true, dash: true }),
      T(54, 42, "Hücre dışı", "e", { bold: true }),
      T(54, 265, "Hücre içi", "e", { bold: true }),
      S(inside
        ? [[202, 132], [236, 111], [295, 111], [332, 130], [328, 195], [296, 201], [286, 166], [244, 166], [232, 201], [204, 195]]
        : [[202, 110], [232, 99], [246, 143], [284, 143], [298, 99], [332, 110], [329, 173], [302, 196], [233, 196], [204, 173]], { tone: "b", fill: "b", bold: true }),
    ];
    const xs = current.sodium ? [220, 266, 312] : [242, 288];
    const symbol = current.potassium ? "K⁺" : "Na⁺";
    const tone = current.potassium ? "a" : "c";
    for (const x of xs) {
      els.push(C(x, ionY, 19, { tone, fill: tone }));
      els.push(T(x, ionY, symbol, "c", { bold: true, tone }));
    }
    if (step === 1) els.push(A(159, 196, 159, 94, "c", { bold: true }));
    if (step === 3) els.push(A(369, 101, 369, 211, "a", { bold: true }));
    if (current.phosphate) els.push(...B(410, 210, "Fosfat bağlı", { w: 165, tone: "warn" }));
    if (step === 1) els.push(T(376, 265, "ATP → ADP", "c", { tone: "warn", bold: true }));
    return { els, readout: [current.note, "Bir çevrimde 3 Na⁺ dışarı, 2 K⁺ içeri. ATP kullanan pompa iyon dağılımını sürdürür. İmpulsun hızlı evrelerinde iyon geçişini voltaj kapılı kanallar sağlar."] };
  },
});
