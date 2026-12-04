import { assistedReproductionStages } from "../assistedReproduction";
import { A, B, C, L, PL, R, S, T, mk } from "./biologyFigures060Kit";
import type { El, Tone } from "./figureKit";

function cell(x: number, y: number, radius: number, tone: Tone = "b"): El[] {
  return [
    C(x, y, radius, { tone, fill: tone, bold: true }),
    C(x, y, radius / 4, { tone, bold: true }),
  ];
}

function sperm(x: number, y: number): El[] {
  return [
    C(x, y, 4, { tone: "b", fill: "b" }),
    S([[x - 3, y], [x - 9, y + 4], [x - 15, y - 4], [x - 21, y]], { tone: "b", open: true }),
  ];
}

export const assistedReproductionFigure = mk({
  caption: "Klasik IVF ile ICSI kullanılan IVF’nin karşılaştırma şeması. Laboratuvar adımları, uygun embriyonun rahme aktarılması ve yerleşme ayrı gösterilir. Çizim ölçekli değildir.",
  alt: "Dört adımlı çizim. Hazırlanan oosit ve sperm ilk adımda. İkinci adımda bir laboratuvar kabı ile tek spermi taşıyan ince araç yan yana. Sonra ilk bölünmeler, rahme aktarılma veya dondurularak saklanma.",
  h: 348,
  steps: assistedReproductionStages.map(stage => stage.name),
  draw: (_value, step) => {
    const els: El[] = [];
    if (step === 0) {
      els.push(
        ...B(130, 44, "Oosit", { w: 222, tone: "c" }),
        ...B(401, 44, "Sperm", { w: 222, tone: "b" }),
        ...cell(130, 153, 55, "c"),
        ...sperm(355, 125), ...sperm(405, 156), ...sperm(453, 185),
        T(130, 247, "Yumurtalıktan alınır", "c", { tone: "c" }),
        T(401, 247, "Örnek hazırlanır", "c", { tone: "b" }),
      );
    } else if (step === 1) {
      els.push(
        ...B(130, 44, "Klasik IVF", { w: 222, tone: "c" }),
        ...B(401, 44, "ICSI", { w: 222, tone: "b" }),
        R(29, 87, 235, 213, { tone: "muted", fill: "muted" }),
        ...cell(159, 148, 33, "c"),
        ...sperm(85, 121), ...sperm(100, 170), ...sperm(124, 192),
        ...cell(378, 149, 45, "c"),
        PL([[507, 142], [450, 142], [395, 148], [450, 155], [507, 155]], { tone: "b", fill: "b" }),
        ...sperm(457, 148),
        T(131, 247, "Aynı kapta karşılaşma", "c", { tone: "c" }),
        T(401, 247, "Tek sperm oosite verilir", "c", { tone: "b" }),
      );
    } else if (step === 2) {
      els.push(
        ...B(266, 44, "Erken embriyo", { w: 282, tone: "c" }),
        ...cell(107, 149, 42, "c"),
        A(156, 149, 211, 149, "muted"),
        C(266, 149, 45, { tone: "c", bold: true }),
        ...cell(249, 149, 16, "c"), ...cell(283, 149, 16, "c"),
        A(322, 149, 374, 149, "muted"),
        C(427, 149, 46, { tone: "c", bold: true }),
        ...cell(412, 135, 13, "c"), ...cell(442, 135, 13, "c"),
        ...cell(412, 164, 13, "c"), ...cell(442, 164, 13, "c"),
        T(266, 244, "İlk bölünmeler izlenir", "c", { tone: "c" }),
      );
    } else {
      els.push(
        ...B(137, 44, "Rahme aktarım", { w: 232, tone: "c" }),
        ...B(401, 44, "Dondurma", { w: 222, tone: "b" }),
        S([[77, 115], [113, 97], [149, 103], [188, 114], [172, 171], [154, 189], [148, 225], [121, 225], [116, 188], [96, 166]], { tone: "c", fill: "c", bold: true }),
        S([[109, 126], [138, 115], [163, 129], [150, 158], [138, 182], [123, 164]], { tone: "c", bold: true }),
        L(134, 213, 134, 153, { tone: "b", bold: true }),
        A(134, 153, 134, 137, "b"),
        C(134, 127, 6, { tone: "b", fill: "b" }),
        R(369, 114, 433, 209, { tone: "b", fill: "b", bold: true }),
        R(366, 98, 436, 119, { tone: "b", fill: "b", bold: true }),
        ...cell(401, 166, 18, "b"),
        T(137, 258, "Yerleşme sonra olabilir", "c", { tone: "c" }),
        T(401, 258, "Sonraki kullanım için", "c", { tone: "b" }),
      );
    }
    return { els, readout: [assistedReproductionStages[step].detail] };
  },
});

export const hivCareFigure = mk({
  caption: "HIV ve AIDS ilişkisinin şeması. İlerleme, etkili tedaviyle azaltılabilir. Oklar zaman ya da kişisel sağlık tahmini vermez.",
  alt: "HIV enfeksiyonundan iki ok ayrılır. Etkili tedaviyle virüs baskılanabilir. Tedavisiz enfeksiyon AIDS aşamasına ilerleyebilir.",
  h: 252,
  draw: () => ({
    els: [
      ...B(266, 44, "HIV enfeksiyonu", { w: 269, tone: "a", bold: true }),
      A(227, 67, 137, 130, "c"),
      A(305, 67, 395, 130, "warn", { dash: true }),
      ...B(137, 174, "Etkili tedaviyle\nvirüs baskılanabilir", { w: 243, tone: "c" }),
      ...B(395, 174, "Tedavisiz AIDS’e\nilerleyebilir", { w: 243, tone: "warn" }),
    ],
    readout: ["HIV virüstür. AIDS gelişebilen bir klinik tablodur. El sıkışma HIV bulaş yolu değildir."],
  }),
});
