import { fmt, poly, seg, v, type FigureDef, type Tone } from "./sectionFigures/figureKit";

export const prismScalePaperTitle = "Prizma açınımını kareli kâğıda çiz";

const original = { length: 12, width: 8, height: 6 };
const grid = [
  ...Array.from({ length: 21 }, (_, x) => seg(v(x, -4), v(x, 7), { tone: "muted", thin: true })),
  ...Array.from({ length: 12 }, (_, offset) => {
    const y = offset - 4;
    return seg(v(0, y), v(20, y), { tone: "muted", thin: true });
  }),
];

const rectangle = (x: number, y: number, w: number, h: number, tone: Tone) =>
  poly([v(x, y), v(x + w, y), v(x + w, y + h), v(x, y + h)], { tone, fill: tone });

function measure(value: number) {
  const rounded = Math.round(value * 100) / 100;
  return `${Math.abs(value - rounded) > 1e-9 ? "≈ " : ""}${fmt(rounded, 2)}`;
}

export const prismScalePaperFigure: FigureDef = {
  caption: "Her kare kâğıtta 1 cm’yi temsil eder. Ekrandaki fiziksel boyutu ölçmek yerine çizimdeki kareleri say.",
  alt: "Kareli zeminde dikdörtgenler prizmasının altı yüzü. Dört yan yüz yatay şeritte. İki taban birinci yan yüzün üstünde ve altında.",
  param: { label: "Ölçek paydası (1 : n)", min: 2, max: 5, step: 1, init: 2 },
  draw: (denominator) => {
    const length = original.length / denominator;
    const width = original.width / denominator;
    const height = original.height / denominator;
    return {
      els: [
        ...grid,
        rectangle(0, 0, length, height, "a"),
        rectangle(length, 0, width, height, "b"),
        rectangle(length + width, 0, length, height, "a"),
        rectangle(2 * length + width, 0, width, height, "b"),
        rectangle(0, height, length, width, "c"),
        rectangle(0, -width, length, width, "c"),
      ],
      readout: [
        `Ölçek 1 : ${denominator}. Kâğıttaki ayrıtlar ${measure(length)} × ${measure(width)} × ${measure(height)} cm.`,
        `Kâğıttaki açınımın alanı ${measure(2 * (length * width + length * height + width * height))} cm².`,
        `Bu ölçülerle katlanan küçük prizmanın hacmi ${measure(length * width * height)} cm³.`,
      ],
    };
  },
};

export const prismScalePaperSupplement = {
  title: prismScalePaperTitle,
  figureTitle: prismScalePaperTitle,
  appendSection: true as const,
  paragraphs: [
    "Dikdörtgenler prizmasının gerçek ayrıtları 12, 8 ve 6 cm olsun. 1 : 2 ölçeğinde kâğıttaki uzunluklar 6, 4 ve 3 cm olur. Kareli kâğıtta dört yan yüzü 6 × 3, 4 × 3, 6 × 3 ve 4 × 3 olarak yan yana çiz. İki 6 × 4 tabanı ilk yüzün üstüne ve altına ekle.",
    "Ölçek 1 : n ise çizimdeki her ayrıtı n ile çarparak gerçek uzunluğa dön. Gerçek yüzey alanı kâğıttaki alanın n² katıdır. Aynı ölçekle katlanan küçük maketten gerçek hacme dönmek için n³ kullan. Alanın iki, hacmin üç ayrı uzunluğa bağlı olduğunu çizimden izle.",
  ],
  summary: "1 : 2’de 12 × 8 × 6 cm prizma kâğıda 6 × 4 × 3 cm olarak aktarılır. Açınım alanı 108 cm², küçük maketin hacmi 72 cm³. Gerçeğe dönmek için alanı 4, hacmi 8 ile çarp.",
  examples: [{
    title: "Kâğıt çiziminden gerçek ölçüye dön",
    prompt: "1 : 2 açınımındaki üç farklı ayrıt 6, 4 ve 3 cm. Gerçek prizmanın yüzey alanı ve hacmi kaçtır?",
    strategy: "Üç ayrıtı da ikiyle çarp veya küçük modelin alan ve hacmine doğru ölçek kuvvetini uygula.",
    steps: [
      { label: "Küçük modeli oku", explanation: "6 × 4, 6 × 3 ve 4 × 3 yüzlerinin her birinden ikişer tane var. Açınım alanı 108 cm²; küçük maketin hacmi 72 cm³.", figureTitle: prismScalePaperTitle },
      { label: "Alanı geri ölçekle", explanation: "Yüzlerin iki boyutu da iki katına çıkar.", expression: "108 · 2² = 432 cm²" },
      { label: "Hacmi geri ölçekle", explanation: "Üç ayrıt da iki katına çıkar.", expression: "72 · 2³ = 576 cm³" },
    ],
    answer: "432 cm² ve 576 cm³",
    check: "Gerçek ayrıtlarla 2 · (12 · 8 + 12 · 6 + 8 · 6) = 432 ve 12 · 8 · 6 = 576.",
    pitfall: "Açınım kâğıttaki alanı gösterir. Hacim için bu çizimin katlanmış hâlinin üç ayrıtını kullan.",
  }],
};
