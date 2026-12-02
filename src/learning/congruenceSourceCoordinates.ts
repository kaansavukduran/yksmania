import { ang, dim, fmt, poly, pt, right, seg, v, vec, type El, type FigureDef } from "./sectionFigures/figureKit";

export const includedAngleSourceTitle = "6 ve 8 kenarlarının arasındaki açıyı değiştir";
export const threeSidesSourceTitle = "Koordinatlarda üç eş kenarı karşılaştır";

const A = v(0, 0);
const B = v(6, 0);
const C = v(0, 8);
const D = v(10, 0);
const E = v(16, 0);
const F = v(10, 8);
const angleCases = new Map([
  [60, { x: 4, length: "2√13" }],
  [90, { x: 0, length: "10" }],
  [120, { x: -4, length: "2√37" }],
]);

const axes = (start: number, end: number, height = 9): El[] => [
  vec(v(start, 0), v(end, 0), { tone: "muted", thin: true }),
  vec(v(0, -0.8), v(0, height), { tone: "muted", thin: true }),
];

export const includedAngleSourceFigure: FigureDef = {
  caption: "AB 6 ve AC 8 birim kalır. Aradaki açıyı değiştirince C noktası ile BC’nin nasıl değiştiğini izle.",
  alt: "A orijinde, B pozitif yatay eksende 6’da. C noktası A’dan 8 birim uzağa, seçilen açıyla yerleşir.",
  param: { label: "İki kenarın arasındaki açı", min: 60, max: 120, step: 30, init: 90, unit: "°" },
  draw: (value) => {
    const theta = angleCases.has(value) ? value : 90;
    const angle = angleCases.get(theta)!;
    const y = Math.sqrt(8 ** 2 - angle.x ** 2);
    const point = v(angle.x, y);
    return {
      els: [
        ...axes(-5, 9),
        poly([A, B, point], { fill: "a" }),
        dim(A, B, "6", point, "b"),
        dim(A, point, "8", B, "b"),
        dim(B, point, angle.length, A, "a"),
        theta === 90 ? right(A, B, point) : ang(A, B, point, `${theta}°`, { r: 38 }),
        pt(A, "A(0, 0)", "sw"),
        pt(B, "B(6, 0)", "e"),
        pt(point, theta === 90 ? "C(0, 8)" : `C(${angle.x}, 4√3)`, "ne"),
      ],
      readout: [
        `Aradaki açı ${theta}°. BC = ${angle.length} birim${theta === 90 ? "." : `, yaklaşık ${fmt(Math.hypot(6 - angle.x, y), 2)}.`}`,
        theta === 90 ? "Dik açı varken Pisagor kullanılır. 6² + 8² = 10²." : "Açı değişince üçüncü kenar değişir. Eşlik için iki kenarın arasındaki açıyı karşılaştır.",
      ],
    };
  },
};

export const threeSidesSourceFigure: FigureDef = {
  caption: "6, 8 ve 10 birimlik kenarları eşleştir. Sağdaki üçgeni yatayda 10 birim sola ötele.",
  alt: "İki dik üçgen yatay eksen üzerinde. Birincinin dik köşesi (0, 0), ikincininki (10, 0). Kenar uzunlukları aynı.",
  steps: ["Koordinatları oku", "Üçgenleri üst üste getir"],
  draw: (_, step) => ({
    els: [
      ...axes(-0.8, 18),
      poly([A, B, C], { fill: "a" }),
      dim(A, B, "6", C, "b"),
      dim(A, C, "8", B, "b"),
      dim(B, C, "10", A, "a"),
      right(A, B, C),
      ...(step === 0 ? [
        poly([D, E, F], { fill: "b", tone: "b" }),
        dim(D, E, "6", F, "b"),
        dim(D, F, "8", E, "b"),
        dim(E, F, "10", D, "a"),
        right(D, E, F),
        pt(A, "A", "s"),
        pt(B, "B", "se"),
        pt(C, "C", "n"),
        pt(D, "D", "s"),
        pt(E, "E", "se"),
        pt(F, "F", "n"),
      ] : [
        vec(v(10, 9.7), v(0, 9.7), { tone: "c" }),
        seg(v(10, 0), v(10, 8), { tone: "muted", dash: true }),
        pt(A, "A ve D", "sw"),
        pt(B, "B ve E", "se"),
        pt(C, "C ve F", "ne"),
      ]),
    ],
    readout: [
      "A(0, 0), B(6, 0), C(0, 8). D(10, 0), E(16, 0), F(10, 8).",
      step === 0 ? "Her çift kenar eşit: 6, 8 ve 10. Üçgenler KKK ile eş." : "D, E ve F’nin x koordinatlarından 10 çıkar. Üç köşe A, B ve C ile çakışır.",
    ],
  }),
};

export const sourceCoordinateCongruence = [
  {
    title: includedAngleSourceTitle,
    figureTitle: includedAngleSourceTitle,
    appendSection: true as const,
    paragraphs: ["KAK’ta açı, verilen iki kenarın ortak köşesindedir. Kaynaktaki A(0, 0), B(6, 0) ve C(0, 8) için aradaki dik açı 90°. Açı değiştiğinde AB ve AC aynı kalır, BC hareket eder."],
    summary: "AB 6 ve AC 8. Aralarında 90° varsa BC 10. Aradaki açı değişince iki kenar tek başına eşlik sağlamaz.",
  },
  {
    title: threeSidesSourceTitle,
    figureTitle: threeSidesSourceTitle,
    appendSection: true as const,
    paragraphs: ["Bir üçgen sağa ötelenince koordinatları değişir, kenar uzunlukları kalır. Üç kenarı ayrı eşleştir. Ötelemenin tersini uyguladığında her köşe karşılığıyla birleşir."],
    summary: "6, 8, 10 üçgenleri KKK ile eş. İkinci üçgeni 10 birim sola öteleyince karşılıklı köşeler aynı yerde olur.",
  },
];
