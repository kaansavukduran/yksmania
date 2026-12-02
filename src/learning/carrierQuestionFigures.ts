import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

export const carrierQuestionId = "f093-membrane-2";

const outside = 6;
const inside = 2;
const membraneSegments = [
  { from: [116, 66], to: [116, 89] }, { from: [145, 66], to: [145, 89] },
  { from: [116, 116], to: [116, 132] }, { from: [145, 116], to: [145, 132] },
  { from: [105, 90], to: [156, 90], emphasis: true },
  { from: [105, 115], to: [156, 115], emphasis: true },
] as const;
const figure: Extract<SourceQuestionFigureSpec, { kind: "geometry" }> = {
  kind: "geometry",
  title: "Zarın iki yanındaki glikoz",
  alt: `Zarın solunda hücre dışı glikoz ${outside} birim, sağında hücre içi glikoz ${inside} birim. Ortada taşıyıcı protein gösteriliyor.`,
  caption: null,
  viewBox: [0, 0, 260, 198],
  labels: [
    { at: [73, 51], text: `Dış · ${outside}`, anchor: "middle" },
    { at: [198, 51], text: `İç · ${inside}`, anchor: "middle" },
    { at: [130, 178], text: "Taşıyıcı", anchor: "middle" },
  ],
  segments: membraneSegments,
  circles: [
    ...Array.from({ length: outside }, (_, i) => ({ center: [22 + i % 3 * 24, 87 + Math.floor(i / 3) * 32] as const, radius: 5 })),
    ...Array.from({ length: inside }, (_, i) => ({ center: [197 + i * 24, 103] as const, radius: 5 })),
  ],
};

const hintFigure: SourceQuestionFigureSpec = {
  kind: "table",
  title: "Yön ve enerji bilgisini ayrı oku",
  alt: "Önce derişimleri karşılaştır, sonra taşıyıcı ve enerji bilgisini ayrı değerlendir.",
  headers: ["Bilgi", "Kontrol et"],
  rows: [
    ["Derişim ve net yön", "Başlangıç ve varış taraflarını karşılaştır."],
    ["Taşıyıcı ve enerji", "Proteinin varlığını ve ATP gözlemini ayrı oku."],
  ],
};

const stepFigures: readonly SourceQuestionFigureSpec[] = [
  {
    ...figure,
    title: "Glikozun gözlenen net yönü",
    alt: `Net ok dıştaki ${outside} birimden içteki ${inside} birime gidiyor.`,
    segments: [
      ...membraneSegments,
      { from: [83, 103], to: [181, 103], emphasis: true },
      { from: [181, 103], to: [170, 96], emphasis: true },
      { from: [181, 103], to: [170, 110], emphasis: true },
    ],
  },
  {
    kind: "table",
    title: "Proteinli pasif geçişin koşulları",
    alt: "Derişim yönü çoktan aza. Uygun taşıyıcı var. Doğrudan ATP tüketimi gözlenmiyor.",
    headers: ["Koşul", "Gözlem"],
    rows: [["Derişim yönü", `${outside} → ${inside}`], ["Taşıyıcı", "Var"], ["Doğrudan ATP tüketimi", "Yok"]],
  },
  {
    kind: "table",
    title: "Gözlemden çıkarılabilecek sonuç",
    alt: "Gözlem kolaylaştırılmış difüzyonla uyumludur. Başka bir gradyana eşlenme bu bilgilerle sınanmadı.",
    headers: ["Gözleme uygun", "Bu veride sınanmadı"],
    rows: [["Kolaylaştırılmış difüzyon", "Başka bir gradyana eşlenme"]],
  },
];

export const carrierQuestionFigures = { figure, hintFigure, stepFigures };
