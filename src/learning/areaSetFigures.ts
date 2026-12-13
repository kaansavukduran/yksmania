import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

type Diagram = Extract<SourceQuestionFigureSpec, { kind: "geometry" }>;
type Point = readonly [number, number];
const label = (x: number, y: number, text: string) => ({
  at: [x, y] as Point,
  text,
  size: 18,
});
const line = (from: Point, to: Point, emphasis = false, dashed = false) => ({
  from,
  to,
  emphasis,
  dashed,
});
const outline = (points: Point[]) =>
  points.map((point, i) => line(point, points[(i + 1) % points.length]));

export function counts(a: number, b: number, both: number) {
  const left = a - both,
    right = b - both;
  return { left, right, union: left + both + right };
}

// The horizontal sections of the lens are bounded by the two circle equations.
const radius = 74,
  offset = 47,
  cx = 155,
  cy = 104;
const edge = (side: number): Point[] =>
  Array.from({ length: 41 }, (_, i) => {
    const y = (i / 20 - 1) * Math.sqrt(radius ** 2 - offset ** 2);
    return [cx + side * (Math.sqrt(radius ** 2 - y ** 2) - offset), cy + y];
  });
const lens = [...edge(1), ...edge(-1).reverse()];

export function vennDiagram(
  a: number | undefined,
  b: number | undefined,
  both: number,
  title: string,
  caption: string,
  showSides = false,
  emphasize = true,
): Diagram {
  const parts = a != null && b != null ? counts(a, b, both) : undefined;
  const sideLabels =
    showSides && parts
      ? [
          label(78, 111, String(parts.left)),
          label(232, 111, String(parts.right)),
        ]
      : [];
  const description = parts
    ? showSides
      ? `Yalnız A’da ${parts.left}, yalnız B’de ${parts.right}.`
      : `A’da toplam ${a}, B’de toplam ${b} eleman.`
    : "Tek tek küme büyüklükleri bilinmiyor.";
  return {
    kind: "geometry",
    title,
    caption,
    alt: `${description} İkisinde de bulunan ${both}. ${caption}`,
    viewBox: [0, 0, 310, 187],
    circles: [-1, 1].map((sign) => ({
      center: [cx + sign * offset, cy],
      radius,
    })),
    shaded: emphasize ? [lens] : [],
    labels: [
      label(85, 21, !parts || showSides ? "A" : "A · " + a),
      label(225, 21, !parts || showSides ? "B" : "B · " + b),
      label(cx, 111, String(both)),
      ...sideLabels,
    ],
  };
}

const sets = (
  a: number | undefined,
  b: number | undefined,
  n: number,
  stem: string,
  hint: string,
  steps: string[],
) => ({
  figure: vennDiagram(a, b, n, "İki küme", stem, false, false),
  hintFigure: vennDiagram(a, b, n, "Ortak bölge", hint),
  stepFigures: steps.map((caption, i) =>
    vennDiagram(a, b, n, `Kümeler · ${i + 1}. adım`, caption, i > 0),
  ),
});

type Shape =
  | "triangle"
  | "pair"
  | "parallel"
  | "cut"
  | "rectangle"
  | "base"
  | "outside"
  | "double";
export function areaDiagram(
  shape: Shape,
  title: string,
  caption: string,
  shift = 2,
): Diagram {
  const tall = shape === "double",
    outside = shape === "outside",
    basic = shape === "base";
  const cut = shape === "cut",
    rectangle = shape === "rectangle";
  const parallel = cut || shape === "parallel" || shape === "pair";
  const unit = 20,
    x = outside ? 92 : 24,
    y = 134,
    h = tall ? 55 : 5 * unit;
  const a: Point = [x, y],
    b: Point = [x + 8 * unit, y];
  const u = outside ? 35 : x + shift * unit;
  const c: Point = [u, y - h],
    d: Point = [u + 8 * unit, y - h],
    foot: Point = [u, y];
  const bottom: Point = [d[0], y];
  const vertices = rectangle
    ? [foot, bottom, d, c]
    : parallel
      ? [a, b, d, c]
      : [a, b, c];
  const segments = outline(vertices);
  const labels = [
    label(
      (vertices[0][0] + vertices[1][0]) / 2,
      y + 24,
      basic || outside || tall ? "b" : "8",
    ),
  ];
  const shaded: Point[][] = [];
  if (shape === "pair") {
    segments.push(line(c, b, true));
    shaded.push([c, b, d]);
  }
  if (cut) shaded.push([a, foot, c]);
  if (rectangle) {
    segments.push(line(b, d, false, true));
    shaded.push([b, bottom, d]);
  }
  if (outside) segments.push(line(foot, a, false, true));
  if (!basic) {
    if (!rectangle) segments.push(line(c, foot, true));
    segments.push(
      line([u + 10, y], [u + 10, y - 10]),
      line([u + 10, y - 10], [u, y - 10]),
    );
    labels.push(
      label(
        u + (outside || shift > 4 ? -14 : 14),
        y - h / 2 + 6,
        tall ? "h" : outside ? "h" : "5",
      ),
    );
  }
  if (tall) {
    const high: Point = [u, y - 2 * h];
    segments.push(
      line(a, high, false, true),
      line(b, high, false, true),
      line(c, high, true),
    );
    labels.push(label(u + 20, y - h * 1.5 + 5, "h"));
  }
  const alt = basic
    ? "Tabanı b olan üçgen."
    : outside
      ? "h tabanın uzantısına dik."
      : tall
        ? "Aynı b tabanında yükseklikler h ve 2h."
        : "Taban 8, dik yükseklik 5 birim.";
  return {
    kind: "geometry",
    title,
    alt: alt + " " + caption,
    caption,
    viewBox: [0, 0, outside ? 276 : parallel || rectangle ? 260 : 220, 168],
    segments,
    labels,
    shaded,
  };
}
function areaSequence(shapes: Shape[], descriptions: string[]) {
  const [figure, hintFigure, ...stepFigures] = shapes.map((shape, i) =>
    areaDiagram(
      shape,
      i === 0
        ? "Taban ve yükseklik"
        : i === 1
          ? "İlk gözlem"
          : `Alan · ${i - 1}. adım`,
      descriptions[i],
    ),
  );
  return { figure, hintFigure, stepFigures };
}

export const areaSetCards = {
  "area-1": areaSequence(
    ["triangle", "pair", "triangle", "pair", "triangle"],
    [
      "Küçük kare dik açıyı gösterir.",
      "İkinci üçgen ilkinin eşidir. Birlikte hangi şekli oluşturdular?",
      "8 birimlik tabana karşılık gelen dik uzaklık 5 birim.",
      "İki eş parça birlikte 8 × 5 = 40 birim².",
      "Tek parça 40 ÷ 2 = 20 birim².",
    ],
  ),
  "area-2": areaSequence(
    ["parallel", "cut", "parallel", "rectangle", "rectangle"],
    [
      "Eğik kenar ile dik yüksekliği ayırt et.",
      "Soldaki üçgeni sağa taşırsan boşluk nasıl dolar?",
      "Dik yükseklik iki paralel kenar arasındadır.",
      "Sağdaki üçgen soldan taşındı. Dikdörtgenin boyutları 8 ve 5.",
      "Bütün dikdörtgen 8 × 5 = 40 birim².",
    ],
  ),
  "area-3": areaSequence(
    ["double", "double", "base", "double", "double"],
    [
      "Kesikli kenarlar ikinci üçgene ait.",
      "Taban uzunluğunu karşılaştır. Hangi ölçü iki kez kullanılıyor?",
      "İlk üçgenin alanı b × h ÷ 2.",
      "Yeni yükseklik h + h. Taban hâlâ b.",
      "Aynı tabanda iki kat yükseklik iki kat alan verir.",
    ],
  ),
  "area-4": areaSequence(
    ["cut", "rectangle", "cut", "rectangle", "rectangle"],
    [
      "Soldaki dik üçgen kesiliyor. Ölçüler örnektir.",
      "Sağa taşınan üçgenin kenarları değişti mi?",
      "Kesim boyunca yüksekliği izle.",
      "Taşınan üçgen sağdaki boşluğu doldurdu.",
      "Hiçbir alan kaybolmadı veya iki kez sayılmadı.",
    ],
  ),
  "area-5": areaSequence(
    ["base", "triangle", "base", "outside", "outside"],
    [
      "b seçilen taban. Karşı köşeden hangi uzaklığı ölçersin?",
      "Dik açı işaretinin hangi kenara değdiğini izle. Ölçüler örnektir.",
      "Önce tabanın doğrultusunu belirle.",
      "Dikmenin ayağı tabanın uzantısına da düşebilir.",
      "h, tepe ile taban doğrusu arasındaki dik uzaklık.",
    ],
  ),
  "kumeler-014-5": sets(
    18,
    16,
    7,
    "Üstteki sayılar küme toplamları. Ortak elemanlar ortada.",
    "Toplamları eklediğinde ortadaki 7 elemanı kaç kez sayarsın?",
    [
      "18 + 16 = 34 sayımda ortak bölge iki kez yer aldı.",
      "Bir tekrarı çıkar. 34 − 7 = 27.",
      "Üç ayrı bölgeden kontrol et. 11 + 7 + 9 = 27.",
    ],
  ),
  "kumeler-014-6": sets(
    22,
    19,
    8,
    "40 kişilik grupta iki dairenin dışında kaç kişi kalır?",
    "Önce dairelerin kapladığı bölgeyi bir kez say.",
    [
      "En az bir etkinliğe katılan 22 + 19 − 8 = 33 kişi var.",
      "Dairelerin dışında 40 − (14 + 8 + 11) = 7 kişi kalır.",
    ],
  ),
  "kumeler-014-9": sets(
    undefined,
    undefined,
    6,
    "30 kişinin 5’i iki dairenin de dışında.",
    "Tam bir etkinlik için ortadaki kişiler sayılmalı mı?",
    [
      "İki dairenin içinde toplam 30 − 5 = 25 kişi var.",
      "Ortadaki 6 kişi iki etkinliğe de katılıyor.",
      "Yalnız birine katılan iki yan bölgede toplam 25 − 6 = 19 kişi var.",
    ],
  ),
};
