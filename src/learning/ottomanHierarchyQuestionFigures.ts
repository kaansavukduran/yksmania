import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

type GeometryFigure = Extract<SourceQuestionFigureSpec, { kind: "geometry" }>;
type TableFigure = Extract<SourceQuestionFigureSpec, { kind: "table" }>;
type Label = NonNullable<GeometryFigure["labels"]>[number];
type Segment = NonNullable<GeometryFigure["segments"]>[number];

export const ottomanHierarchyQuestionId = "f026h-osmanli-askeri-teskilat-1";

const fullLabels: Label[] = [
  { at: [195, 33], text: "Kapıkulu", anchor: "middle", size: 23 },
  { at: [90, 108], text: "Piyade", anchor: "middle", size: 22 },
  { at: [300, 108], text: "Süvari", anchor: "middle", size: 22 },
  { at: [90, 163], text: "Yeniçeri", anchor: "middle", size: 20 },
  { at: [90, 196], text: "Cebeci", anchor: "middle", size: 20 },
  { at: [300, 163], text: "Sipah", anchor: "middle", size: 20 },
  { at: [300, 196], text: "Silahtar", anchor: "middle", size: 20 },
];

const branchLines: Segment[] = [
  { from: [195, 46], to: [195, 64], emphasis: true },
  { from: [90, 64], to: [300, 64], emphasis: true },
  { from: [90, 64], to: [90, 88], emphasis: true },
  { from: [300, 64], to: [300, 88], emphasis: true },
  { from: [90, 117], to: [90, 128] },
  { from: [27, 128], to: [90, 128] },
  { from: [27, 128], to: [27, 190] },
  { from: [27, 157], to: [44, 157] },
  { from: [27, 190], to: [45, 190] },
  { from: [300, 117], to: [300, 128] },
  { from: [248, 128], to: [300, 128] },
  { from: [248, 128], to: [248, 190] },
  { from: [248, 157], to: [260, 157] },
  { from: [248, 190], to: [260, 190] },
];

const given: GeometryFigure = {
  kind: "geometry",
  title: "Kapıkulu ve iki kolu",
  alt: "Üstte Kapıkulu. Piyade kolunda Yeniçeri ve Cebeci, süvari kolunda Sipah ve Silahtar var.",
  caption: "Şema iki kolu ve dört birimi gösterir.",
  viewBox: [0, 0, 390, 215],
  segments: branchLines,
  labels: fullLabels,
};

export const ottomanHierarchyQuestionFigures = {
  figure: given,
  hintFigure: {
    kind: "geometry",
    title: "Şemanın katlarını bul",
    alt: "Üst başlık altında iki kol var. Her kolun altında ayrı birimlere yer açılır.",
    caption: "İlk kutuyu ve iki kolu ayrı oku.",
    viewBox: [0, 0, 390, 126],
    segments: branchLines.slice(0, 4),
    labels: [
      { at: [195, 33], text: "Üst başlık", anchor: "middle", size: 23 },
      { at: [90, 108], text: "Birinci kol", anchor: "middle", size: 20 },
      { at: [300, 108], text: "İkinci kol", anchor: "middle", size: 20 },
    ],
  },
  stepFigures: [
    {
      ...given,
      title: "Üst başlık ile kolları ayır",
      alt: "Kapıkulu üstte. Piyade ve süvari ayrı kollar olarak ona bağlanır.",
      caption: "Kapıkulu üst başlıktır.",
      viewBox: [0, 0, 390, 126],
      labels: fullLabels.slice(0, 3),
      segments: branchLines.slice(0, 4),
    },
    {
      kind: "table",
      title: "İki kolun birimleri",
      alt: "Piyade ve süvari.",
      headers: ["Kol", "Örnekler"],
      rows: [["Piyade", "Yeniçeri, Cebeci"], ["Süvari", "Sipah, Silahtar"]],
    },
    {
      kind: "table",
      title: "Bir kurum, farklı görevler",
      alt: "Ortak ve farklı bilgiler.",
      headers: ["Özellik", "Şemadan okunan"],
      rows: [
        ["Ortak bağlılık", "Kapıkulu"],
        ["Birimler", "Piyade ve süvari ayrı kollar."],
        ["Yeniçerinin yeri", "Piyade kolundaki bir birim."],
      ],
    },
  ],
} satisfies { figure: GeometryFigure; hintFigure: GeometryFigure; stepFigures: readonly (GeometryFigure | TableFigure)[] };
