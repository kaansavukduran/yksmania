import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

export const plantPlasmolysisQuestionId = "f093-membrane-6";
export const ogmCellTransportQuestionPage = "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/konu-pekistirme/tyt/biyoloji/files/basic-html/page95.html";

type Geometry = Extract<SourceQuestionFigureSpec, { kind: "geometry" }>;
type Point = readonly [number, number];
type Segment = NonNullable<Geometry["segments"]>[number];

function outline(points: readonly Point[], emphasis = false): Segment[] {
  return points.map((from, index) => ({ from, to: points[(index + 1) % points.length], emphasis }));
}

function cell(left: number, top: number, width: number, height: number, contracted = false) {
  const corners = (inset: number): Point[] => [
    [left + inset, top + inset], [left + width - inset, top + inset],
    [left + width - inset, top + height - inset], [left + inset, top + height - inset],
  ];
  const inset = contracted ? 22 : 7;
  const bevel = contracted ? 9 : 2;
  const [a, b, c, d] = corners(inset);
  return [
    ...outline(corners(0), true),
    ...outline(corners(3), true),
    ...outline([
      [a[0] + bevel, a[1]], [b[0] - bevel, b[1]], [b[0], b[1] + bevel], [c[0], c[1] - bevel],
      [c[0] - bevel, c[1]], [d[0] + bevel, d[1]], [d[0], d[1] - bevel], [a[0], a[1] + bevel],
    ]),
  ];
}

const initial = cell(99, 46, 92, 91);
const stem = {
  kind: "geometry",
  title: "Bitki hücresi ortama bırakıldığında",
  alt: "Hipertonik ortamda başlangıçtaki bitki hücresi. Suya geçirgen hücre zarı sağlam çeperin hemen içinde.",
  caption: "Şema başlangıç anını gösterir.",
  viewBox: [0, 0, 314, 183],
  segments: initial,
  labels: [
    { at: [157, 25], text: "Hipertonik ortam", anchor: "middle", size: 19 },
    { at: [145, 164], text: "Başlangıç", anchor: "middle", size: 19 },
  ],
} satisfies Geometry;

export const plantPlasmolysisQuestionFigures = {
  figure: stem,
  hintFigure: {
    ...stem,
    title: "İçteki ve dıştaki sınırı ayır",
    alt: "Soldaki işaret dıştaki sağlam çeperi, sağdaki işaret onun hemen içindeki hücre zarını gösterir.",
    caption: "İki sınırın hangi özelliklerinin farklı olduğunu düşün.",
    segments: [...initial, { from: [58, 75], to: [99, 75] }, { from: [184, 106], to: [244, 106] }],
    labels: [
      ...stem.labels,
      { at: [49, 72], text: "Çeper", anchor: "end", size: 17 },
      { at: [252, 112], text: "Zar", anchor: "start", size: 17 },
    ],
  },
  stepFigures: [
    {
      ...stem,
      title: "Suyun ilk net hareketi",
      alt: "Su oku, bitki hücresinin içinden sağ taraftaki hipertonik ortama gider. Ok ilk net yönü gösterir.",
      caption: "Zarı geçen su önce net olarak dışarı yönelir.",
      segments: [
        ...initial,
        { from: [157, 95], to: [249, 95], emphasis: true },
        { from: [249, 95], to: [235, 84], emphasis: true },
        { from: [249, 95], to: [235, 106], emphasis: true },
      ],
      labels: [...stem.labels, { at: [260, 101], text: "Su", anchor: "start", size: 19 }],
    },
    {
      kind: "geometry",
      title: "Çeper sabit, iç sınır geri çekiliyor",
      alt: "Solda başlangıçtaki hücre, sağda su kaybeden hücre. Dış çeperler aynı boyutta. Sağda iç hücre zarı çeperden belirgin biçimde uzakta.",
      caption: "Dıştaki çeperi cetvel gibi kullan. Değişim iç sınırda.",
      viewBox: [0, 0, 314, 171],
      segments: [...cell(28, 23, 90, 104), ...cell(196, 23, 90, 104, true)],
      labels: [
        { at: [73, 151], text: "Başlangıç", anchor: "middle", size: 19 },
        { at: [241, 151], text: "Su kaybı sonrası", anchor: "middle", size: 18 },
      ],
    },
    {
      kind: "table",
      title: "Plazmolizi çizimden tanı",
      alt: "Çeper dış sınırını korur. Zarla sınırlanan iç bölüm küçülür ve çeperden ayrılır.",
      headers: ["Sınır", "Gözlem"],
      rows: [["Çeper", "Dış biçimini korur."], ["Hücre zarı", "Çeperden uzaklaşır."]],
    },
  ],
} satisfies { figure: Geometry; hintFigure: Geometry; stepFigures: readonly SourceQuestionFigureSpec[] };
