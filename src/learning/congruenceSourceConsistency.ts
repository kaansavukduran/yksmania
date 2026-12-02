import { ang, dim, fmt, poly, pt, right, seg, txt, v, type FigureDef } from "./sectionFigures/figureKit";

export const geometryConsistencyTitle = "Denklem sonucunu çizimde ölç";

const reported = 9;
const along = 4;
const opposite = 4 * Math.sqrt(3);
const actual = Math.sqrt((6 - along) ** 2 + opposite ** 2);
const equalSides = "2√13";

const A = v(0, 0);
const B = v(6, 0);
const C = v(along, opposite);
const H = v(along, 0);

export const geometryConsistencyFigure: FigureDef = {
  caption: "6 ve 8 birimlik kenarlar arasına 60° koy. Verilen üçüncü kenarı çizimin kendi uzunluğuyla karşılaştır.",
  alt: "İki kenarı ve aralarındaki açısı verilen bir üçgen. İkinci adım C’den çizilen dikmeyi, son iki adım bulunan ve bildirilen uzunlukları aynı ölçekte gösterir.",
  steps: ["Eşitliği yaz", "Dikmeyi çiz", "Uzunluğu karşılaştır", "Veriyi onar"],
  draw: (_, step) => {
    if (step === 0) return {
      els: [
        poly([A, B, C], { fill: "a" }),
        dim(A, B, "6", C, "b"),
        dim(A, C, "8", B, "b"),
        ang(A, B, C, "60°", { tone: "b" }),
        pt(A, "A", "sw"), pt(B, "B", "se"), pt(C, "C", "n"),
        txt(v(7.8, 3), "EF = 9", "e"),
      ],
      readout: ["KAK, karşılıklı BC ve EF kenarlarının eşit olmasını gerektirir. Yalnız 2x + 1 = 9 denkleminden x = 4 çıkar."],
    };
    if (step === 1) return {
      els: [
        poly([A, B, C], { fill: "a" }),
        seg(C, H, { tone: "b", dash: true }),
        right(H, B, C, "b"),
        dim(H, B, "2", C, "b"),
        dim(H, C, "4√3", B, "b"),
        dim(B, C, equalSides, A, "a"),
        pt(A, "A", "sw"), pt(H, "H", "s"), pt(B, "B", "se"), pt(C, "C", "n"),
      ],
      readout: [
        "Dikme ayağı H, A’dan 8 · cos 60° = 4 birim uzakta. HB = 6 − 4 = 2. CH = 8 · sin 60° = 4√3.",
        `Pisagor ile BC² = 2² + (4√3)² = 52. BC = ${equalSides} ≈ ${fmt(actual, 2)}.`,
      ],
    };
    const checking = step === 2;
    const visibleReported = checking ? reported : actual;
    const upperLabel = checking ? "Sorudaki EF" : "Düzeltilen EF";
    const reportText = checking ? String(reported) : equalSides;
    return {
      els: [
        seg(v(0, 3), v(visibleReported, 3), { tone: "b", bold: true }),
        seg(v(0, 0), v(actual, 0), { tone: "a", bold: true }),
        txt(v(0, 3.5), upperLabel, "e"),
        txt(v(0, 0.5), "Çizimdeki BC", "e"),
        pt(v(visibleReported, 3), reportText, "ne", "b"),
        pt(v(actual, 0), equalSides, "se", "a"),
      ],
      readout: checking ? [
        `Çizimdeki BC, ${equalSides} ≈ ${fmt(actual, 2)} birim. Bildirilen EF 9 birim. KAK bu kenarları eşit gerektirdiği için sorunun verileri birbiriyle çelişir.`,
      ] : [
        `EF = ${equalSides} seçilince iki çizgi aynı uzunlukta olur. Bu veride 2x + 1 = ${equalSides}, x = (2√13 − 1)/2.`,
      ],
    };
  },
};

export const geometryConsistencySupplement = {
  title: geometryConsistencyTitle,
  figureTitle: geometryConsistencyTitle,
  appendSection: true as const,
  paragraphs: [
    "Eşlik bir uzunluğu karşısındaki kenara aktarır. Aktardığın sayının diğer verilenlerle birlikte aynı üçgeni kurduğunu ayrıca denetle.",
    "6, 8 ve 60° ile karşı kenar 2√13 çıkar. Bu kenarı 9 birim kabul edersen hesaplanan x = 4 yalnız bir denklemi sağlar. Üçgenin gerçek ölçülerini yeniden çizerek denetle.",
  ],
  summary: "KAK ile BC = EF. Fakat 6, 8, 60° koşulunda BC = 2√13. EF 9 verilirse çelişki var. EF = 2√13 olunca x = (2√13 − 1)/2.",
};
