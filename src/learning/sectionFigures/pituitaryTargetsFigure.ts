import { A, C, L, R, S, T, mk } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

const organs = {
  growth: [
    S([[324, 83], [342, 73], [355, 83], [393, 83], [406, 73], [423, 83], [420, 105], [405, 108], [392, 98], [354, 98], [342, 109], [324, 102]], { tone: "b", fill: "b" }),
    S([[327, 131], [355, 116], [396, 116], [423, 131], [397, 149], [356, 149]], { tone: "a", fill: "a" }),
    L(353, 133, 399, 133, { tone: "a", thin: true }),
  ],
  gonad: [
    S([[339, 95], [354, 82], [373, 85], [381, 99], [372, 117], [353, 122], [337, 108]], { tone: "a", fill: "a" }),
    S([[388, 94], [404, 84], [419, 93], [426, 112], [418, 127], [401, 126], [389, 109]], { tone: "b", fill: "b" }),
    C(357, 100, 6, { tone: "a" }), C(368, 106, 4, { tone: "a" }),
    S([[400, 101], [415, 101], [402, 111], [415, 114]], { tone: "b", open: true }),
  ],
  milk: [
    ...[[342, 98], [359, 84], [366, 104], [372, 120], [348, 124]].map(([x, y]) => C(x, y, 12, { tone: "a", fill: "a" })),
    L(363, 108, 424, 108, { tone: "a", bold: true }),
    L(365, 121, 402, 111, { tone: "a" }),
  ],
  thyroid: [
    S([[368, 97], [346, 78], [331, 92], [336, 117], [354, 128], [369, 114], [386, 114], [403, 128], [422, 115], [425, 90], [408, 78], [389, 97]], { tone: "a", fill: "a" }),
  ],
  adrenal: [
    S([[344, 112], [357, 92], [393, 99], [413, 126], [397, 144], [359, 146], [343, 133]], { tone: "muted", fill: "muted" }),
    S([[343, 98], [351, 75], [375, 63], [398, 75], [413, 101], [379, 92]], { tone: "warn", fill: "warn", bold: true }),
  ],
  pigment: [
    R(327, 76, 429, 141, { tone: "muted", fill: "muted" }),
    L(327, 99, 429, 99, { tone: "b", bold: true }),
    C(355, 115, 8, { tone: "a", fill: "a" }), C(378, 114, 8, { tone: "a", fill: "a" }), C(401, 114, 8, { tone: "a", fill: "a" }),
  ],
} satisfies Record<string, El[]>;

const targets = [
  { hormone: "GH", target: "Kemik ve kas", organ: "growth", detail: "Büyüme hormonu (GH), kemik ve kas dahil farklı dokularda büyümeyi destekler." },
  { hormone: "FSH", target: "Yumurtalık ve testis", organ: "gonad", detail: "FSH, yumurtalıkta folikül gelişimine katkı verir. Testiste Sertoli hücreleri üzerinden sperm oluşumunu destekler." },
  { hormone: "LH", target: "Yumurtalık ve testis", organ: "gonad", detail: "LH, yumurtlamayı tetikler ve korpus luteumu destekler. Testiste Leydig hücrelerinin testosteron salgılamasını uyarır." },
  { hormone: "PRL", target: "Meme bezleri", organ: "milk", detail: "Prolaktin (PRL), süt üretimini destekler. Sütün kanallara itilmesinde oksitosin ayrı görev alır." },
  { hormone: "TSH", target: "Tiroit", organ: "thyroid", detail: "TSH, tiroit bezini tiroit hormonu üretimi ve salımı yönünde uyarır." },
  { hormone: "ACTH", target: "Böbrek üstü kabuğu", organ: "adrenal", detail: "ACTH, böbrek üstü bezinin kabuğunda özellikle kortizol üretimini uyarır." },
  { hormone: "MSH", target: "Melanositler", organ: "pigment", detail: "MSH, melanin yapımıyla ilişkilidir. Hipofizin ara bölgesiyle ilişkilendirilen bu hormonun kaynaktaki yeri, erişkin insandaki başlıca ön lob hormonları listesiyle birlikte okunur." },
] as const;

export const pituitaryTargetsFigure = mk({
  caption: "Hedef doku şemaları, ölçekli değil. Her adımda bir hormonun hedefini ve o dokudaki etkisini karşılaştır.",
  alt: "Solda hipofiz bölümü ve hormonun adı, sağda seçilen hedef doku çizimi var. Hedefler kemik ve kas, eşeysel bezler, meme, tiroit, böbrek üstü kabuğu veya melanositlerdir.",
  h: 218,
  steps: targets.map(target => target.hormone),
  draw: (_value, step) => {
    const chosen = targets[step];
    const els = [
      S([[76, 76], [138, 77], [154, 110], [142, 145], [92, 151], [64, 127]], { tone: "c", fill: "c" }),
      T(109, 174, chosen.hormone === "MSH" ? "Ara bölge" : "Ön hipofiz", "c", { bold: true }),
      A(160, 109, 307, 109, "c", { bold: true }),
      T(236, 83, chosen.hormone, "c", { tone: "c", bold: true }),
      ...organs[chosen.organ],
      T(378, 174, chosen.target, "c", { bold: true }),
    ];
    return { els, readout: [chosen.detail] };
  },
});
