import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

type Geometry = Extract<SourceQuestionFigureSpec, { kind: "geometry" }>;
type Point = readonly [number, number];

export const facingPolesQuestion = "miknatislar-ve-manyetik-alan-q1";
export const unknownMagnetismQuestion = "miknatislar-ve-manyetik-alan-q3";

function bar(left: number, top: number, right: number, bottom: number) {
  const corner: Point[] = [[left, top], [right, top], [right, bottom], [left, bottom]];
  return corner.map((from, index) => ({ from, to: corner[(index + 1) % corner.length] }));
}

export function horizontalMagnetArrow(fromX: number, toX: number, y: number) {
  const corner = toX + (toX < fromX ? 12 : -12);
  return [
    { from: [fromX, y] as Point, to: [toX, y] as Point, emphasis: true },
    { from: [corner, y - 7] as Point, to: [toX, y] as Point, emphasis: true },
    { from: [corner, y + 7] as Point, to: [toX, y] as Point, emphasis: true },
  ];
}

function facingPoles(showForce: boolean, markFacing: boolean): Geometry {
  const title = showForce ? "Kuvvet okları iki ayrı mıknatıs üzerinde" : markFacing ? "Birbirine en yakın iki uç" : "Birbirine bakan iki N ucu";
  return {
    kind: "geometry", title,
    alt: showForce
      ? "Soldaki mıknatısa sola, sağdakine sağa doğru aynı büyüklükte kuvvet etki ediyor."
      : "İki ayrı çubuk yan yana. Aradaki boşluğa bakan iki uç N olarak etiketli.",
    viewBox: [0, 0, 335, 155],
    segments: [
      ...bar(26, 64, 136, 102), ...bar(200, 64, 310, 102),
      { from: [82, 64], to: [82, 102] }, { from: [254, 64], to: [254, 102] },
      ...(showForce ? [...horizontalMagnetArrow(108, 39, 40), ...horizontalMagnetArrow(228, 297, 40)] : []),
    ],
    points: markFacing && !showForce ? [{ at: [136, 115], emphasis: true }, { at: [200, 115], emphasis: true }] : [],
    labels: [
      { at: [109, 90], text: "N", anchor: "middle", size: 22 },
      { at: [227, 90], text: "N", anchor: "middle", size: 22 },
      { at: [80, 133], text: "Sol mıknatıs", anchor: "middle", size: 18 },
      { at: [254, 133], text: "Sağ mıknatıs", anchor: "middle", size: 18 },
    ],
  };
}

const noOtherForces = facingPoles(false, false);
export const facingPolesFigures = {
  figure: noOtherForces,
  hintFigure: {
    ...facingPoles(false, true),
    title: "Aradaki boşluğa bakan uçları bul",
    caption: "İlk adımda yalnız boşluğun iki yanındaki etiketlere bak.",
  },
  stepFigures: [
    facingPoles(false, true),
    facingPoles(true, true),
    {
      kind: "table",
      title: "İki mıknatıs için kuvvet sonucu",
      alt: "N ve N aynı cins. Kuvvetler birbirinden uzağa. Kutuplar kaybolmaz.",
      headers: ["Gözlem", "Yorum"],
      rows: [["N ve N", "Aynı cins"], ["Kuvvetlerin yönü", "Birbirinden uzağa"], ["Etkileşim", "İtme"]],
    },
  ],
} satisfies { figure: Geometry; hintFigure: Geometry; stepFigures: readonly SourceQuestionFigureSpec[] };

function attraction(pole: "N" | "S", explain = false): Geometry {
  const otherPole = pole === "N" ? "S" : "N";
  return {
    kind: "geometry", title: `${pole} ucu yaklaştığında`,
    alt: explain
      ? `${pole} kutbuna yakın yüzde ${otherPole} benzeri indüklenmiş yönlenme çizilmiş.`
      : `Soldaki mıknatısın X cismine bakan ucu ${pole}. Asılı X cismi mıknatısa doğru sapmış.`,
    viewBox: [0, 0, 327, 164],
    segments: [
      ...bar(24, 80, 154, 122), { from: [87, 80], to: [87, 122] },
      { from: [225, 24], to: [287, 24] },
      { from: [257, 24], to: [224, 80] },
      ...bar(177, 80, 266, 122),
      ...(explain ? [{ from: [222, 80] as Point, to: [222, 122] as Point, dashed: true }] : []),
    ],
    labels: [
      { at: [54, 107], text: otherPole, anchor: "middle", size: 22 },
      { at: [120, 107], text: pole, anchor: "middle", size: 22 },
      { at: [222, 146], text: explain ? "İndüklenmiş düzen" : "Asılı X cismi", anchor: "middle", size: 19 },
      ...(explain
        ? [{ at: [199, 108] as Point, text: otherPole, anchor: "middle" as const, size: 19 }, { at: [243, 108] as Point, text: pole, anchor: "middle" as const, size: 19 }]
        : [{ at: [222, 107] as Point, text: "X", anchor: "middle" as const, size: 22 }]),
    ],
  };
}

export const unknownMagnetismFigures = {
  figure: {
    kind: "group",
    title: "İki kutup karşısında aynı X gözlemi",
    alt: "İlk çizimde N ucu, ikinci çizimde S ucu X’e bakıyor. Her iki çizimde asılı X mıknatısa doğru sapıyor.",
    figures: [attraction("N"), attraction("S")],
  },
  hintFigure: {
    kind: "table",
    title: "Gözlenen ile bilinmeyeni ayır",
    alt: "N yakınında da S yakınında da X mıknatısa sapıyor. X’in başlangıçtaki durumu verilmemiş.",
    headers: ["Deney", "Verilen"],
    rows: [["N yakında", "X yaklaşır"], ["S yakında", "X yaklaşır"], ["X’in başlangıcı", "Bilinmiyor"]],
  },
  stepFigures: [
    attraction("N", true),
    {
      kind: "group",
      title: "Her iki gözleme uyan mıknatıslanma modeli",
      alt: "Dış kutup tersine çevrilince cismin yakın yüzündeki indüklenmiş kutup da tersine dönüyor. İki durumda yakın uçlar zıt.",
      figures: [attraction("N", true), attraction("S", true)],
    },
    {
      kind: "table",
      title: "Çekimin kanıtladığı ve kanıtlamadığı",
      alt: "Geçici mıknatıslanma iki çekimle uyumlu. Önceden kalıcı mıknatıs olduğu sonucu zorunlu değil.",
      headers: ["Yorum", "Gözlemden sonuç"],
      rows: [["Manyetik tepki", "Var"], ["Önceden kalıcı mıknatıs", "Zorunlu değil"], ["Ayırt edici ek gözlem", "Bilinen uçtan itme"]],
    },
  ],
} satisfies { figure: SourceQuestionFigureSpec; hintFigure: SourceQuestionFigureSpec; stepFigures: readonly SourceQuestionFigureSpec[] };
