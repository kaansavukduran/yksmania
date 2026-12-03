import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

type Geometry = Extract<SourceQuestionFigureSpec, { kind: "geometry" }>;
type Segment = NonNullable<Geometry["segments"]>[number];

export const phaseQuestionId = "f021-bioa-ayt-fotosentez-tepkimeler-9";
export const nitrogenQuestionId = "f021-bioa-ayt-fotosentez-tepkimeler-10";

function box(left: number, top: number, width: number, height: number): Segment[] {
  const right = left + width;
  const bottom = top + height;
  return [
    { from: [left, top], to: [right, top] },
    { from: [right, top], to: [right, bottom] },
    { from: [right, bottom], to: [left, bottom] },
    { from: [left, bottom], to: [left, top] },
  ];
}

function downArrow(x: number, from: number, to: number, emphasis = false): Segment[] {
  return [
    { from: [x, from], to: [x, to], emphasis },
    { from: [x - 5, to - 6], to: [x, to], emphasis },
    { from: [x + 5, to - 6], to: [x, to], emphasis },
  ];
}

function phases(title: string, alt: string, labels: readonly string[], emphasis = false): Geometry {
  return {
    kind: "geometry",
    title,
    alt,
    caption: null,
    viewBox: [0, 0, 330, 402],
    segments: [...box(15, 13, 300, 112), ...downArrow(66, 132, 259, emphasis), ...box(15, 265, 300, 115)],
    labels: [
      { at: [165, 58], text: "Işık evresi", anchor: "middle" },
      { at: [165, 107], text: "Tilakoit", anchor: "middle" },
      ...labels.map((text, index) => ({
        at: [192, labels.length === 1 ? 205 : 178 + index * 53] as const,
        text,
        anchor: "middle" as const,
      })),
      { at: [165, 311], text: "Calvin", anchor: "middle" },
      { at: [165, 361], text: "Stroma", anchor: "middle" },
    ],
  };
}

export const phaseQuestionFigures = {
  figure: phases("Fotosentezin iki evresi", "Tilakoit zarındaki ışığa bağlı evreden stromadaki Calvin döngüsüne bir bağlantı oku var.", ["?"]),
  hintFigure: phases("İki evre arasındaki oku izle", "Calvin döngüsü stromada. Bağlantı okunun nereden geldiğini ve ne taşıyabileceğini düşün.", ["Ürünler?"], true),
  stepFigures: [
    {
      kind: "table",
      title: "Işık hangi evrede doğrudan kullanılır?",
      alt: "Işığa bağlı evrede klorofil ışığı soğurur. Calvin döngüsü bu ışık enerjisini taşıyıcılar üzerinden kullanır.",
      headers: ["Evre", "Işığın kullanımı"],
      rows: [["Işığa bağlı evre", "Klorofil ışığı soğurur"], ["Calvin döngüsü", "Taşıyıcılar enerji sağlar"]],
    },
    phases("ATP ve NADPH’nin yolu", "ATP ve NADPH ışığa bağlı evrede sağlanır, Calvin döngüsüne aktarılır.", ["ATP", "NADPH"], true),
    {
      kind: "table",
      title: "Karbon bağlama için koşullar",
      alt: "Calvin döngüsünde ATP enerji, NADPH indirgeme gücü sağlar. Enzimler uygun koşullarda çalışır.",
      headers: ["Gereksinim", "Görev"],
      rows: [["ATP", "Enerji aktarımı"], ["NADPH", "İndirgeme gücü"], ["Uygun enzim koşulları", "Karbon bağlama tepkimeleri"]],
    },
  ],
} satisfies { figure: Geometry; hintFigure: Geometry; stepFigures: readonly SourceQuestionFigureSpec[] };

export const nitrogenQuestionFigures = {
  figure: {
    kind: "geometry",
    title: "Verilen maddeler ve hedef ürün",
    caption: null,
    alt: "Üstte karbondioksit ile su, altında karbon iskeleti var. Bir ok karbon iskeletinden azot içeren amino asit hedefine gider.",
    viewBox: [0, 0, 330, 402],
    segments: [...box(15, 13, 300, 65), ...downArrow(165, 84, 114), ...box(15, 120, 300, 112),
      ...downArrow(165, 239, 307), ...box(15, 314, 300, 65)],
    labels: [
      { at: [165, 57], text: "CO₂ + H₂O", anchor: "middle" },
      { at: [165, 164], text: "Karbon", anchor: "middle" },
      { at: [165, 213], text: "iskeleti", anchor: "middle" },
      { at: [221, 285], text: "?", anchor: "middle" },
      { at: [165, 359], text: "Amino asit", anchor: "middle" },
    ],
  },
  hintFigure: {
    kind: "table",
    title: "Başlangıçtaki ve hedefteki atomları karşılaştır",
    alt: "Karbondioksit karbon ve oksijen içerir. Su hidrojen ve oksijen içerir. Hedef amino asitte hangi ek atom türü gerekir?",
    headers: ["Madde", "Atom türleri"],
    rows: [["CO₂", "C ve O"], ["H₂O", "H ve O"], ["Hedef amino asit", "C, H, O ve ?"]],
  },
  stepFigures: [
    {
      kind: "table",
      title: "İki girdinin atom türleri",
      alt: "Karbondioksit ve su bir arada karbon, hidrojen ve oksijen sağlar.",
      headers: ["Verilen girdi", "Atom türleri"],
      rows: [["CO₂", "C ve O"], ["H₂O", "H ve O"]],
    },
    {
      kind: "table",
      title: "Amino asidin yapısındaki fark",
      alt: "Karbon iskeletinde C, H, O bulunur. Sorudaki amino asitte ayrıca N bulunur.",
      headers: ["Yapı", "Karşılaştırılan atomlar"],
      rows: [["Karbon iskeleti", "C, H, O"], ["Hedef amino asit", "C, H, O ve N"]],
    },
    {
      kind: "table",
      title: "Ürüne katılan girdiler",
      alt: "Karbon iskeleti ve kullanılabilir azot, ilgili enzimli dönüşümlerle amino asit yapımına katılır.",
      headers: ["Girdi", "Ürüne katkısı"],
      rows: [["Karbon iskeleti", "Karbon yapısı"], ["Kullanılabilir azot", "Azot atomu"], ["Enzimli dönüşümler", "Bu girdilerin ürüne katılmasını sağlar"]],
    },
  ],
} satisfies { figure: Geometry; hintFigure: SourceQuestionFigureSpec; stepFigures: readonly SourceQuestionFigureSpec[] };
