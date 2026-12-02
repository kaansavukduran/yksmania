import { dim, fmt, mul, poly, pt, right, seg, txt, v, vec, type FigureDef } from "./sectionFigures/figureKit";

export const scaleFromVertexTitle = "Aynı köşeden küçülen üçgen";
export const paperFoldTitle = "Kat yerinden tabanı ve alanı bul";

const origin = v(0, 0);
const horizontal = v(6, 0);
const vertical = v(0, 8);
const area = horizontal[0] * vertical[1] / 2;
const perimeter = horizontal[0] + vertical[1] + Math.hypot(horizontal[0], vertical[1]);

export const scaleFromVertexFigure: FigureDef = {
  caption: "Izgara çizgileri 2 birim aralıklı. A sabitken B ve C köşelerini aynı oranda A’ya yaklaştır, çevre ve alanı karşılaştır.",
  alt: "Eş ölçekli eksenlerde A(0; 0), B(6; 0) ve C(0; 8). İçteki küçük dik üçgen A köşesini paylaşır, küçük hipotenüs büyük hipotenüse paraleldir.",
  param: { label: "Küçük / büyük uzunluk oranı (%)", min: 25, max: 75, step: 5, init: 50 },
  steps: ["Köşeleri eşleştir", "Çevre ve alanı karşılaştır"],
  draw: (percent, step) => {
    const k = percent / 100;
    const smallB = mul(horizontal, k), smallC = mul(vertical, k);
    return {
      els: [
        ...[2, 4, 6].map((x) => seg(v(x, 0), v(x, 8), { tone: "muted", thin: true })),
        ...[2, 4, 6, 8].map((y) => seg(v(0, y), v(6, y), { tone: "muted", thin: true })),
        poly([origin, horizontal, vertical], { fill: "a" }),
        poly([origin, smallB, smallC], { tone: "b", fill: "b", dash: true }),
        vec(origin, v(7, 0)), vec(origin, v(0, 9)),
        txt(v(7, 0), "x", "e"), txt(v(0, 9), "y", "n"), right(origin, horizontal, vertical),
        pt(origin, "A", "sw"), pt(horizontal, "B", "se"), pt(vertical, "C", "w"),
        pt(smallB, "D", "s", "b"), pt(smallC, "E", "w", "b"),
      ],
      readout: step === 0 ? [
        `A sabit. D(${fmt(smallB[0], 2)}; 0) ve E(0; ${fmt(smallC[1], 2)}). AD/AB = AE/AC = ${fmt(k, 2)}.`,
      ] : [
        `Çevre: ${perimeter} · ${fmt(k, 2)} = ${fmt(perimeter * k, 2)} birim.`,
        `Alan: ${area} · ${fmt(k, 2)}² = ${fmt(area * k ** 2, 2)} birim².`,
        `Küçük / büyük alan oranı ${fmt(k ** 2, 4)}. Taban ve yükseklik aynı oranda değişir.`,
      ],
    };
  },
};

const middleCut = 6;
const secondCut = 10;
const givenFoldArea = 48;
const originalHeight = middleCut * 2;
const outsideHeight = 2 * secondCut - originalHeight;
const originalBase = 2 * givenFoldArea * originalHeight / outsideHeight ** 2;

export const paperFoldFigure: FigureDef = {
  caption: "Kat çizgisini 6 veya 10 birime ayarla. Kat çizgisinin iki yanındaki eş uzaklıkları ve sola taşan bölgeyi izle.",
  alt: "ABC dik üçgeninde A, B’nin üstünde, C, B’nin sağındadır. AB’ye paralel kat çizgisi tabanı dik keser. C’nin yansıması önce B’ye, ikinci durumda B’nin soluna düşer.",
  param: { label: "Kat çizgisi uzunluğu", min: middleCut, max: secondCut, step: secondCut - middleCut, init: middleCut, unit: " birim" },
  steps: ["Kesiti yerleştir", "Katlanmayı izle", "Alanı hesapla"],
  draw: (length, step) => {
    const distance = originalBase * (originalHeight - length) / originalHeight;
    const reflected = v(2 * distance - originalBase, 0);
    const cutBase = v(distance, 0), cutTop = v(distance, length);
    const apex = v(0, 2 * length - originalHeight);
    const base = v(originalBase, 0), top = v(0, originalHeight);
    const isMiddle = length === middleCut;
    const readout = isMiddle ? [
      "6 birimlik kat çizgisi AB’ye paraleldir. C, katlanınca B’nin üstüne gelir.",
      "Kat çizgisi BC’nin orta dikmesidir. Benzer kesit yarı yükseklikte: AB = 2 · 6 = 12 birim.",
      "6 birimlik kesitte yansıma B’de kalır. Taşan alan için 10 birimlik çizgiye geç.",
    ] : [
      "10 birimlik kat çizgisi AB’ye paraleldir. Sola taşan vurgulu bölge 48 birim².",
      "Kat çizgisi B’den b/6 uzakta. C’nin yansıması B’nin 2b/3 kadar soluna düşer. Vurgulu üçgenin yüksekliği 8 birimdir.",
      `48 = (2b/3) · 8 / 2. Buradan b = ${originalBase} ve ABC’nin alanı ${originalBase} · 12 / 2 = ${originalBase * originalHeight / 2} birim² çıkar.`,
    ];
    return {
      els: [
        poly([origin, base, top], { fill: "a" }), right(origin, base, top),
        seg(cutBase, cutTop, { tone: "b", bold: true }), right(cutBase, base, cutTop, "b"),
        dim(cutBase, cutTop, String(length), base, "b"),
        ...(!isMiddle ? [poly([reflected, origin, apex], { tone: "c", fill: "c" })] : []),
        ...(step > 0 ? [seg(cutTop, reflected, { dash: true, tone: "c" })] : []),
        ...(step > 0 && !isMiddle ? [dim(reflected, origin, step === 2 ? "12" : "2b/3", apex, "c"),
          pt(reflected, "C′", "sw", "c")] : []),
        ...(step > 0 ? [dim(origin, top, "12", base, "a")] : []),
        ...(step === 2 && !isMiddle ? [dim(origin, base, String(originalBase), top)] : []),
        pt(top, "A", "n"), pt(origin, step > 0 && isMiddle ? "B = C′" : "B", "s"), pt(base, "C", "se"),
      ],
      readout: [readout[step]],
    };
  },
};

export const similarityWorksheetSupplements = [
  {
    title: scaleFromVertexTitle, figureTitle: scaleFromVertexTitle, appendSection: true as const,
    paragraphs: ["A köşesini sabit al. B ve C’nin uzaklıklarını yarıya indirince iki dik kenar da yarıya iner. Küçülen hipotenüs aslına paralel kalır. Çevre uzunlukların toplamından, alan ise iki dik kenarın çarpımından değişir."],
    summary: "A(0; 0), B(6; 0), C(0; 8) üçgeninde yarı ölçekte D(3; 0), E(0; 4). Çevre 24’ten 12’ye, alan 24’ten 6’ya iner.",
  },
  {
    title: paperFoldTitle, figureTitle: paperFoldTitle, appendSection: true as const,
    paragraphs: ["2026 TYT Temel Matematik 35’te ilk katlama C’yi B’ye taşır. Kat yeri iki noktanın orta dikmesidir. 6 birimlik orta kesitin iki katı, üçgenin tam yüksekliğini verir.",
      "10 birimlik kesitte ayrı bir katlama yapılır. İlk kâğıdın tamamını düşün, C’nin yeni yerini kat çizgisine eş uzaklıkla bul. Kitapçıkta maviyle gösterilen üçgenin alanı üzerinden kâğıdın tabanını çıkar."],
    summary: "İlk katta tam yükseklik 12. İkinci katta taşan üçgenin tabanı 2b/3, yüksekliği 8. Alanı 48’den tam taban 18, ABC’nin alanı 108 birim². Resmî anahtar A.",
  },
];
