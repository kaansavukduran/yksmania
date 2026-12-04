import { S, T, lead, mk } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

const beams: [number, number][][] = [
  [[92, 107], [128, 143], [161, 122], [191, 114], [219, 145], [247, 119], [279, 123]],
  [[83, 188], [128, 143], [166, 174], [203, 192], [219, 145], [266, 171], [286, 152]],
  [[78, 231], [129, 209], [166, 174], [178, 224], [218, 249], [252, 212], [266, 171], [292, 198]],
  [[129, 209], [119, 254], [178, 224], [161, 265]],
  [[203, 192], [252, 212], [281, 250]],
];

export const trabecularSpaceFigure = mk({
  caption: "Uzun kemiğin uç bölgesinden şematik bir yakın görünüm. Ağ çizgileri kemik kirişleri, aradaki alanlar ilik boşluklarıdır.",
  alt: "Solda kemik kesiti. Açık dış sınır içinde dallanan kirişler ağ oluşturur. Kirişler arasındaki iki boşlukta, ikinci adımda kıvrımlı damar dalları görülür.",
  h: 312,
  steps: ["Kemik kirişleri", "İlik ve damar aralıkları"],
  draw: (_value, step) => {
    const marrow = step === 1;
    const els: El[] = [
      S([[63, 176], [73, 104], [110, 62], [186, 46], [263, 69], [308, 110], [323, 195], [304, 251], [241, 284], [154, 283], [90, 263]], { tone: "muted", fill: "muted", bold: true }),
      S([[76, 176], [88, 109], [122, 77], [187, 61], [254, 84], [293, 119], [308, 194], [291, 241], [236, 268], [157, 269], [102, 253]], { tone: "a", fill: "a" }),
      ...lead(274, 91, 334, 62, "Sık dış tabaka", "muted"),
    ];
    for (const points of beams) els.push(S(points, { open: true, tone: "a", bold: true }));
    if (marrow) {
      els.push(S([[311, 229], [268, 225], [235, 228], [222, 214]], { open: true, tone: "warn", bold: true }), S([[267, 224], [274, 208], [279, 190]], { open: true, tone: "warn" }));
      els.push(...lead(256, 228, 332, 236, "Damar", "warn", true));
      els.push(...lead(271, 156, 331, 161, "İlik aralığı", "muted", true));
    } else {
      els.push(...lead(266, 171, 333, 170, "Trabekül", "a", true));
      els.push(T(188, 293, "Kirişler bağlantılı bir ağ oluşturur", "c", { tone: "a" }));
    }
    return { els, readout: [marrow
      ? "Damar, kirişler arasındaki ilik bölgesindedir. Süngerimsi kemikte sık kemikteki tipik osteon düzeni bulunmayabilir."
      : "Trabekül adı verilen kemik kirişleri birbirine bağlanır. Sık kemikten oluşan dış sınırın içinde ağ ve ilik aralıkları birlikte bulunur."] };
  },
});
