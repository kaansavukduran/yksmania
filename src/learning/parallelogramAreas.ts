import type { GuideSection, WorkedExample } from "./guides/types";
import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

export const squareFrameTitle = "Kare eğilince alanı nasıl değişir?";
export const squareFrameExampleTitle = "Kenar sabitken alan kaybını bul";
export const squareFrameSide = 13;
export const squareFrameExampleDrop = 5;

export function squareFrameAreas(drop: number) {
  const separation = Math.sqrt(squareFrameSide ** 2 - drop ** 2);
  const original = squareFrameSide ** 2;
  const current = squareFrameSide * separation;
  return { separation, original, current, lost: original - current };
}

const example = squareFrameAreas(squareFrameExampleDrop);

export const squareFrameTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Durum", "Düşey kenar", "Kenarlar arası dik açıklık", "Alan"],
  rows: [
    ["Kare", "13 birim", "13 birim", `${example.original} birim²`],
    ["Eğilmiş çerçeve", "13 birim", `${example.separation} birim`, `${example.current} birim²`],
  ],
};

export const squareFrameExample: WorkedExample = {
  title: squareFrameExampleTitle,
  prompt: "Kenarları 13 birim olan kare çerçevenin sol kenarı sabit. Sağ kenar dik kalıp iki ucu da 5 birim aşağı inince çerçeve eşkenar dörtgen oluyor. Dört çubuğun boyu aynı kalıyor. Kaplanan alan kaç birimkare azalır?",
  strategy: "Düşey kenarı taban seç. İki düşey kenarın birbirine en kısa uzaklığı yataydır. O yatay uzunluğu bul.",
  steps: [
    { label: "Sabit uzunluğu bul", explanation: "Karede ve eğilmiş çerçevede düşey kenar 13 birimdir. Oluşan alan, iki düşey kenar arasındaki yatay açıklığa bağlıdır.", figureTitle: squareFrameTitle },
    { label: "Yeni dik açıklığı ölç", explanation: "Eğik çubuk 13 birim, düşey kayma 5 birim. Bu iki uzunluk dik üçgenin hipotenüsü ve bir dik kenarıdır.",
      expression: `√(13² − 5²) = ${example.separation} birim` },
    { label: "Alanları karşılaştır", explanation: "İlk alan 169 birimkare. Eğilmiş çerçevede aynı düşey kenarı yeni yatay açıklıkla çarp.",
      expression: `${example.original} − ${example.current} = ${example.lost} birim²` },
  ],
  answer: `Alan ${example.lost} birim² azalır.`,
  check: "Kaymayı sıfıra getir. Yatay açıklık yeniden 13 birim, alan kaybı sıfır olur.",
  pitfall: "Düşey kayma 5 birim. Alan hesabında gereken uzunluk iki düşey kenar arasındaki yatay açıklıktır.",
};

type Geometry = Extract<SourceQuestionFigureSpec, { kind: "geometry" }>;
type Segment = NonNullable<Geometry["segments"]>[number];

export const parallelogramAreaCardId = "f032-tyt-geo-paralelkenar-ozel-dortgenler-032-3";

const [a, b, c, d] = [[28, 113], [172, 113], [208, 29], [64, 29]] as const;
const foot = [64, 113] as const;
const outline: Segment[] = [{ from: a, to: b }, { from: b, to: c }, { from: c, to: d }, { from: d, to: a }];
const perpendicular: Segment[] = [
  { from: d, to: foot, dashed: true },
  { from: [64, 104], to: [73, 104] },
  { from: [73, 104], to: [73, 113] },
];

function areaDiagram(title: string, alt: string, segments = [...outline, ...perpendicular]): Geometry {
  return {
    kind: "geometry", title, alt, caption: null, segments,
    viewBox: [0, 0, 240, 183],
    labels: [
      { at: [100, 165], text: "12", anchor: "middle" },
      { at: [76, 77], text: "7", anchor: "start" },
    ],
  };
}

export const parallelogramAreaCardFigures = {
  figure: areaDiagram("Paralelkenarın tabanı ve dik yüksekliği", "Yatay alt kenar 12 birim. Üst kenardan bu tabana indirilen dik çizgi 7 birim."),
  hintFigure: areaDiagram("Yüksekliği tabana dik olarak eşleştir", "Alt kenar 12 birim. Kesikli çizgi tabana dik ve 7 birim. Alan hesabında bu iki uzunluğu kullan."),
  stepFigures: [
    areaDiagram("Tabanı ve yüksekliği birlikte göster", "Alt kenar 12 birim, ona ait dik yükseklik 7 birim."),
    {
      kind: "math",
      title: "Taban ile yüksekliği çarp",
      alt: "Alan için 12 ile 7’yi çarp.",
      expression: { kind: "text", text: "S = 12 × 7" },
    },
    areaDiagram("Köşegen alanı ikiye ayırır", "Toplam alan 84 birimkare. Çizilen köşegen paralelkenarı her biri 42 birimkare olan iki üçgene ayırır.", [
      ...outline, ...perpendicular, { from: a, to: c, emphasis: true },
    ]),
  ],
} satisfies {
  figure: SourceQuestionFigureSpec;
  hintFigure: SourceQuestionFigureSpec;
  stepFigures: readonly SourceQuestionFigureSpec[];
};
