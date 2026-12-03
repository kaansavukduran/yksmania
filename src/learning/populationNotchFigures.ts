import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

export const populationNotchQuestionId = "f018-geo-nufus-piramitleri-5";
type Diagram = Extract<SourceQuestionFigureSpec, { kind: "geometry" }>;
type Segment = NonNullable<Diagram["segments"]>[number];

const bands = [
  { age: "25–29", y: 175, men: 7, women: 7 },
  { age: "20–24", y: 281, men: 3, women: 6 },
  { age: "15–19", y: 387, men: 6, women: 6 },
] as const;

const axisLeft = 208;
const axisRight = 402;
const thousand = 22;

function bar(x1: number, x2: number, center: number, emphasis = false): Segment[] {
  const top = center - 22;
  const bottom = center + 22;
  return [
    { from: [x1, top], to: [x2, top], emphasis },
    { from: [x2, top], to: [x2, bottom], emphasis },
    { from: [x2, bottom], to: [x1, bottom], emphasis },
    { from: [x1, bottom], to: [x1, top], emphasis },
  ];
}

function chart(highlightMiddle = false): Diagram {
  return {
    kind: "geometry",
    title: "Tek tarihte üç yaş grubu",
    alt: "Özgün nüfus kesiti, bin kişi. " +
      bands.map(({ age, men, women }) => `${age} yaşta erkek ${men}, kadın ${women}.`).join(" "),
    caption: "Yatay ölçek bin kişi.",
    viewBox: [0, 0, 610, 521],
    segments: [
      { from: [axisLeft, 128], to: [axisLeft, 436] },
      { from: [axisRight, 128], to: [axisRight, 436] },
      { from: [axisLeft - 7 * thousand, 436], to: [axisLeft, 436] },
      { from: [axisRight, 436], to: [axisRight + 7 * thousand, 436] },
      ...bands.flatMap(({ age, y, men, women }) => [
        ...bar(axisLeft - men * thousand, axisLeft, y, highlightMiddle && age === "20–24"),
        ...bar(axisRight, axisRight + women * thousand, y),
      ]),
    ],
    labels: [
      { at: [118, 90], text: "Erkek", anchor: "middle" },
      { at: [492, 90], text: "Kadın", anchor: "middle" },
      ...bands.map(({ age, y }) => ({ at: [305, y + 17] as const, text: age, anchor: "middle" as const })),
      { at: [axisLeft - 7 * thousand, 493], text: "7" },
      { at: [axisLeft, 493], text: "0" },
      { at: [axisRight, 493], text: "0" },
      { at: [axisRight + 7 * thousand, 493], text: "7" },
    ],
  };
}

const hintFigure: SourceQuestionFigureSpec = {
  kind: "table",
  title: "Aynı sütunda üç yaş aralığı",
  alt: "Erkek tarafında 20–24 yaşın iki komşu çubuğunu bul. Üçünü aynı ölçekte karşılaştır.",
  headers: ["Çubuk", "Karşılaştır"],
  rows: [["20–24 yaş erkek", "15–19 ve 25–29 yaş erkek"]],
};

const stepFigures: readonly SourceQuestionFigureSpec[] = [
  {
    ...chart(true),
    title: "Ortadaki yaş çubuğu",
    alt: `İşaretlenen 20–24 erkek çubuğu ${bands[1].men} bin kişi. Komşuları ${bands[0].men} bin ve ${bands[2].men} bin kişi.`,
  },
  {
    kind: "table",
    title: "Aynı gözleme iki olası yol",
    alt: "Altı bin kişiden üç bin kişinin ayrılması ve başlangıçta üç bin kişi olması, gözlemde aynı üç bin kişiyi verebilir.",
    headers: ["Özgün varsayım", "Gözlem"],
    rows: [["6 bin kişiden 3 bin kişi ayrılır", "3 bin kişi"], ["Başlangıçta 3 bin kişi vardır", "3 bin kişi"]],
  },
  {
    kind: "table",
    title: "Çubuktan okunan ve ek kayıt gereken bilgi",
    alt: "Gruptaki kişi sayısı grafikten okunur. Azlığın nedeni için başka kayıt gerekir.",
    headers: ["Soru", "Gerekli bilgi"],
    rows: [["Bu yaş grubunda kaç kişi var?", "Yaş ve cinsiyet çubuğu"], ["Grup neden daha az?", "Doğum, göç, ölüm veya kayıt bilgisi"]],
  },
];

export const populationNotchFigures = { figure: chart(), hintFigure, stepFigures };
