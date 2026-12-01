import type { GuideSection, WorkedExample } from "./guides/types";
import { fmt, pt, seg, txt, v, type FigureDef } from "./sectionFigures/figureKit";

export const realCoordinateTitle = "Sayı doğrusundan koordinat düzlemine";
const fixedCoordinate = 1.5;

const axisMinimum = -3.5;
const axisMaximum = 3.5;
const choices = ["Bir gerçek sayı seç", "İki koordinatla bir nokta bul", "Sırayı değiştir ve karşılaştır"];
const tickValues = [-3, -2, -1, 0, 1, 2, 3];

export function realCoordinatePair(number: number, swapped = false) {
  return swapped ? v(fixedCoordinate, number) : v(number, fixedCoordinate);
}

const pairLabel = ([x, y]: readonly [number, number]) => `(${fmt(x)}; ${fmt(y)})`;
const xAxis = [
  seg(v(axisMinimum, 0), v(axisMaximum, 0), { tone: "ink" }),
  ...tickValues.map((x) => seg(v(x, -0.09), v(x, 0.09), { tone: "ink", thin: true })),
  txt(v(axisMaximum, 0), "x", "e", { small: true, bold: true }),
];
const yAxis = [
  seg(v(0, axisMinimum), v(0, axisMaximum), { tone: "ink" }),
  ...tickValues.map((y) => seg(v(-0.09, y), v(0.09, y), { tone: "ink", thin: true })),
  txt(v(0, axisMaximum), "y", "n", { small: true, bold: true }),
];
const gridLines = tickValues.filter((value) => value !== 0).flatMap((value) => [
  seg(v(value, axisMinimum), v(value, axisMaximum), { tone: "muted", thin: true }),
  seg(v(axisMinimum, value), v(axisMaximum, value), { tone: "muted", thin: true }),
]);

export const realCoordinateFigure: FigureDef = {
  caption: "Sayıyı seç. Önce sayı doğrusundaki yerini, sonra ikinci koordinatla düzlemdeki yerini gör. Son adımda koordinatları yer değiştir. Sürgü, gerçek sayıların içinden örnek değerler gösterir.",
  alt: "Bir eksende tek gerçek sayının yeri gösterilir. Sonraki adımlarda eşit birimli yatay x ve düşey y eksenleri, P noktası ve sırası ters çevrilen Q noktası gösterilir. Noktaların tam koordinatları çizimin altında yazılır.",
  param: { label: "Seçilen gerçek sayı", min: -3, max: 3, step: 0.5, init: -2 },
  steps: choices,
  draw: (value, step) => {
    if (step === 0) {
      return {
        els: [
          ...xAxis,
          txt(v(0, 0), "0", "s", { small: true }),
          pt(v(value, 0), "P", "n", "a"),
        ],
        readout: [`ℝ: P, sayı doğrusunda ${fmt(value)} değerine karşılık gelir.`],
      };
    }
    const point = realCoordinatePair(value);
    const swapped = realCoordinatePair(value, true);
    const same = point[0] === swapped[0];
    const showingSwap = step === 2;
    return {
      els: [
        ...gridLines,
        ...xAxis,
        ...yAxis,
        txt(v(0, 0), "0", "sw", { small: true }),
        seg(v(point[0], 0), point, { tone: "a", dash: true }),
        seg(v(0, point[1]), point, { tone: "a", dash: true }),
        pt(point, showingSwap && same ? "P = Q" : "P", "nw", "a"),
        ...(showingSwap && !same ? [pt(swapped, "Q", "se", "c")] : []),
      ],
      readout: [
        `ℝ×ℝ: P ${pairLabel(point)}. Yatay koordinat ${fmt(point[0])}, düşey koordinat ${fmt(point[1])}.`,
        ...(showingSwap ? [
          `Q ${pairLabel(swapped)}. ${same ? "İki koordinat eşit, P ve Q aynı nokta." : "Sıra değişti, P ve Q ayrı noktalar."}`,
        ] : [`${fmt(value)} tek başına düzlemde bir noktayı belirlemez. Bu örnekte düşey koordinat 1,5.`]),
      ],
    };
  },
};

const coordinateTable: GuideSection["table"] = {
  layout: "table",
  headers: ["Gösterim", "Bir nokta için gereken bilgi", "Örnek"],
  rows: [
    ["ℝ", "Bir gerçek sayı", "−2"],
    ["ℝ×ℝ veya ℝ²", "Sırası belirli iki gerçek sayı", "(−2; 1,5)"],
    ["x ekseni", "İkinci koordinat sıfır", "(−2; 0)"],
  ],
};

const coordinateExample: WorkedExample = {
  title: "Aynı sayılar yer değiştirince nokta değişir mi?",
  prompt: "P (−2; 1,5) ile Q (1,5; −2) noktalarını düşün. Bu iki nokta düzlemde aynı yerde mi?",
  strategy: "Önce yatay x koordinatını, sonra düşey y koordinatını oku.",
  steps: [
    { label: "P’yi yerleştir", explanation: "Başlangıç noktasından 2 birim sol ve 1,5 birim yukarı git.", figureTitle: realCoordinateTitle },
    { label: "Q’yu yerleştir", explanation: "Başlangıç noktasından 1,5 birim sağ ve 2 birim aşağı git." },
    { label: "İki koordinatı karşılaştır", explanation: "İlk koordinatlar farklı. Aynı nokta için hem birinci hem ikinci koordinat eşit olmalıdır." },
  ],
  answer: "P ile Q farklı noktalardır.",
  check: "İki sayı da 1,5 olsaydı yerlerini değiştirmek (1,5; 1,5) noktasını değiştirmezdi.",
  pitfall: "Nokta bir sayı kümesi gibi okunmaz. Yatay ve düşey koordinatın sırası önemlidir.",
};

export const realCoordinateSupplement = {
  title: realCoordinateTitle,
  figureTitle: realCoordinateTitle,
  paragraphs: [
    "ℝ, gerçek sayılar kümesidir. Bir başlangıç noktası, birim ve yön seçtiğinde sayı doğrusundaki her nokta tek bir gerçek sayıya karşılık gelir. 0 başlangıcı, negatif sayılar solu, pozitif sayılar sağı gösterir.",
    "Birbirine dik iki sayı doğrusu düzlemi adreslemeyi sağlar. Yatay eksen x, düşey eksen y’dir. Düzlemdeki her noktanın bir x ve bir y değeri vardır. ℝ×ℝ veya ℝ², bu sıralı gerçek sayı çiftlerinin kümesidir.",
    "Bir tam sayı ile bir ondalık sayı aynı çiftte kullanılabilir. Çift (−2; 1,5) yazıldığında noktalı virgül iki koordinatı ayırır. Yatay adımı önce, düşey adımı sonra oku.",
  ],
  summary: "Sayı doğrusunda bir gerçek sayı, koordinat düzleminde sıralı iki gerçek sayı bir noktayı belirler.",
  appendSection: true as const,
  table: coordinateTable,
  examples: [coordinateExample],
};
