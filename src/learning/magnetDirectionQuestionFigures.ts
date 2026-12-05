import { horizontalMagnetArrow as horizontalArrow } from "./magnetObservationsFigures";
import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

type Geometry = Extract<SourceQuestionFigureSpec, { kind: "geometry" }>;
type Point = readonly [number, number];

export const barFieldDirectionQuestion = "miknatislar-ve-manyetik-alan-q4";
export const compassDirectionQuestion = "miknatislar-ve-manyetik-alan-q5";


function barField(stage: 0 | 1 | 2): Geometry {
  const center: Point = [166, 124];
  const segments: NonNullable<Geometry["segments"]> = [
    { from: [92, 107], to: [240, 107] }, { from: [240, 107], to: [240, 141] },
    { from: [240, 141], to: [92, 141] }, { from: [92, 141], to: [92, 107] },
    { from: [166, 107], to: [166, 141], dashed: true },
    ...(stage >= 1 ? horizontalArrow(150, 180, 50) : []),
    ...(stage === 2 ? horizontalArrow(240, 92, 124) : []),
  ];
  return {
    kind: "geometry",
    title: ["Çubuk mıknatısın içi ve dışı", "Dış çizgide N’den S’ye", "Alan çizgisini içeride kapat"][stage],
    alt: [
      "Solda N, sağda S kutbu olan çubuk mıknatıs. Bir örnek çizginin iç ve dış kısımlarına henüz yön oku konmadı.",
      "Dış alandaki örnek çizgi soldaki N ucundan sağdaki S ucuna yönelir.",
      "Dışarıda N’den S’ye giden çizgi içeride S’den N’ye dönerek kapanır.",
    ][stage],
    viewBox: [0, 0, 333, 184],
    segments,
    arcs: [{ center, radius: 74, start: 0, degrees: 180 }],
    points: [{ at: [92, 124] }, { at: [240, 124] }],
    labels: [
      { at: [71, 129], text: "N", anchor: "middle", size: 21 },
      { at: [261, 129], text: "S", anchor: "middle", size: 21 },
      { at: [166, 25], text: "Dış bölge", anchor: "middle", size: 18 },
      { at: [166, 168], text: "Çubuğun içi", anchor: "middle", size: 18 },
    ],
  };
}

export const barFieldDirectionFigures = {
  figure: barField(0),
  hintFigure: {
    kind: "table",
    title: "Çizginin iki parçasını izle",
    alt: "Önce çubuk dışındaki parçayı oku. Kapanması için içeride izlediği parçayı ayrı düşün.",
    headers: ["Parça", "Ne okunacak?"],
    rows: [["Dış çizgi", "Dışarıdaki ok"], ["İç çizgi", "Kapanışın yönü"]],
  },
  stepFigures: [
    barField(1),
    barField(2),
    {
      kind: "table",
      title: "Dış ve iç yön sırası",
      alt: "Dışarıda N’den S’ye, içeride S’den N’ye. İki parça tek kapalı çizgi oluşturur.",
      headers: ["Bölge", "Yön"],
      rows: [["Dışarı", "N → S"], ["İçeri", "S → N"]],
    },
  ],
} satisfies { figure: Geometry; hintFigure: SourceQuestionFigureSpec; stepFigures: readonly SourceQuestionFigureSpec[] };

function compass(needle: boolean): Geometry {
  const point: Point = [126, 89];
  return {
    kind: "geometry",
    title: needle ? "N ucu yerel B yönüne döner" : "P noktasındaki verilen B vektörü",
    alt: needle
      ? "Pusula merkezinde N ucu sağa ve S ucu sola. N ucu yerel B vektörüyle aynı yönde."
      : "P noktasında B vektörü yatay olarak sağa yönelmiş. Pusula iğnesinin konumu henüz gösterilmiyor.",
    viewBox: [0, 0, 332, 173],
    segments: [
      ...horizontalArrow(needle ? 205 : point[0], 275, 89),
      ...(needle ? [{ from: [81, 89] as Point, to: [126, 89] as Point }, ...horizontalArrow(126, 169, 89)] : []),
    ],
    points: [{ at: point, emphasis: true }],
    circles: needle ? [{ center: point, radius: 58 }] : [],
    labels: [
      { at: [234, 67], text: "B", anchor: "middle", size: 23 },
      { at: [126, 167], text: "P", anchor: "middle", size: 20 },
      ...(needle
        ? [{ at: [161, 72] as Point, text: "N", anchor: "middle" as const, size: 21 }, { at: [87, 72] as Point, text: "S", anchor: "middle" as const, size: 21 }]
        : []),
    ],
  };
}
export const compassDirectionFigures = {
  figure: compass(false),
  hintFigure: {
    kind: "table",
    title: "Pusulanın bulunduğu yerde ne verilmiş?",
    alt: "Yerel B sıfır değil ve sağa yönlü. Bir mıknatıs merkezi veya başka alan yönü verilmemiş.",
    headers: ["Bilgi", "Değer"],
    rows: [["Nokta", "P"], ["Toplam B", "Sağa, sıfır değil"]],
  },
  stepFigures: [
    { ...compass(false), title: "Noktanın verilen toplam alanı" },
    compass(true),
    {
      kind: "table",
      title: "Verilen B ve iki pusula ucu",
      alt: "B ve N ucu sağa bakar. S ucu sola bakar.",
      headers: ["Öğe", "Yön"],
      rows: [["Toplam B", "Sağa"], ["N ucu", "Sağa"], ["S ucu", "Sola"]],
    },
  ],
} satisfies { figure: Geometry; hintFigure: SourceQuestionFigureSpec; stepFigures: readonly SourceQuestionFigureSpec[] };
