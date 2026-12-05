import type { WorkedExample } from "./guides/types";
import { ang, dim, fmt, foot, poly, pt, rad, right, seg, ticks, v, type FigureDef } from "./sectionFigures/figureKit";

export const rulerTrigTitle = "Cetvelde iki benzer dik üçgen";
export const towerTrigTitle = "Vericinin yüksekliği ve yer açısı";
export const roofTrigTitle = "Çatıyı ortadan iki dik üçgene ayır";

const rulerFigure: FigureDef = {
  caption: "Büyük üçgeni değiştir. Cetvelin iç ve dış eğik kenarları paralel kalır.",
  alt: "Büyük ABC dik üçgeninin içinde daha küçük DEF dik üçgeni var. Dik köşeler C ve F, x açısı E’de ve y açısı A’da. Eğik kenarlar paralel.",
  param: { label: "Büyük üçgenin ölçeği", min: 2, max: 4, step: 0.5, init: 2, unit: " kat" },
  steps: ["Açıları eşleştir", "Kenar oranını bul", "Sinüsü oku"],
  draw: (scale, step) => {
    const width = 12 * scale;
    const A = v(width, 5 * scale), B = v(0, 0), C = v(width, 0);
    const D = v(width - 4, 6.5), E = v(width - 16, 1.5), F = v(width - 4, 1.5);
    return {
      els: [
        poly([B, A, C], { fill: "a" }), poly([E, D, F], { fill: "b" }),
        right(C, A, B), right(F, D, E), ang(A, B, C, "y", { tone: "a", r: 38 }),
        ang(E, F, D, "x", { tone: "b", r: 29 }),
        pt(A, "A", "n"), pt(B, "B", "w"), pt(C, "C", "e"),
        pt(D, "D", "n"), pt(E, "E", "w"), pt(F, "F", "se"),
        ...(step >= 1 ? [dim(B, C, fmt(width), A, "a"), dim(A, C, fmt(5 * scale), B, "a")] : []),
        ...(step === 2 ? [dim(A, B, fmt(13 * scale), C, "b")] : []),
      ],
      readout: [
        ["Büyük üçgende B açısı x’e eşit. x ve y’nin toplamı 90°."],
        ["tan x = 5/12 olduğuna göre küçük üçgenin dik kenarlarını 5 ve 12 oranında al.", "Pisagor ile hipotenüs 13 oranındadır."],
        ["y’nin karşısındaki kenar BC. sin y = BC / AB = 12/13.", "Üçgeni büyütmek bu oranı değiştirmez."],
      ][step],
    };
  },
};

const towerFigure: FigureDef = {
  caption: "Açıyı değiştir. A ve C arasındaki telin yüksek ucu, açının tanjantıyla belirlenir.",
  alt: "Yerdeki C noktası ile vericinin B tabanı arasında yatay 20 metre var. C’den A’ya tel uzanır. C’de yer açısı, B’de diklik işareti bulunur.",
  param: { label: "Yerden tele açı", min: 25, max: 55, step: 1, init: 39, unit: "°", plain: true },
  steps: ["Verilenleri göster", "Yüksekliği hesapla"],
  draw: (angle, step) => {
    const base = 20;
    const tangent = Math.tan(rad(angle));
    const height = base * tangent;
    const A = v(base, height), B = v(base, 0), C = v(0, 0);
    return {
      els: [
        seg(v(-2, 0), v(23, 0), { tone: "muted" }),
        poly([C, B, A], { fill: "a" }), right(B, C, A),
        seg(A, B, { tone: "b", bold: true }),
        seg(v(19.1, height), v(21, height), { tone: "b" }),
        seg(v(20, height), v(20, height + 1), { tone: "b" }),
        ang(C, B, A, `${angle}°`, { tone: "a", r: 41 }),
        pt(A, "A", "n"), pt(B, "B", "se"), pt(C, "C", "w"),
        dim(C, B, "20 m", A, "a"),
        ...(step ? [dim(B, A, `≈ ${fmt(height, 1)} m`, C, "b")] : []),
      ],
      readout: step
        ? [`AB = 20 · tan ${angle}° ≈ ${fmt(height, 1)} m.`,
          ...(angle === 39 ? ["Soruda verilen tan 39° ≈ 0,8 kullanılırsa sonuç yaklaşık 16 m olur."] : [])]
        : ["Açının karşısındaki kenar AB, komşu kenar BC’dir. BC = 20 m."],
    };
  },
};

const roofFigure: FigureDef = {
  caption: "Eş yan kenarlar sabitken tabanı değiştir. Ortadan inen dikme tabanı iki eş parçaya böler.",
  alt: "ABC ikizkenar çatı iskeletinde A tepede, B ve C tabanın uçlarında. Tepe açısı 180° − 2x, iki yan kenar 10 metre. Taban orta noktasından yanlara iki dik destek uzanır.",
  param: { label: "Çatının tabanı", min: 12, max: 16, step: 2, init: 16, unit: " m" },
  steps: ["Eş kenarları ve açıları göster", "Yarı tabanla tanjantı bul"],
  draw: (base, step) => {
    const side = 10;
    const half = base / 2;
    const height = Math.sqrt(side ** 2 - half ** 2);
    const A = v(0, height), B = v(-half, 0), C = v(half, 0), H = v(0, 0);
    const L = foot(H, A, B), R = foot(H, A, C);
    const heightReadout = `${Number.isInteger(height) ? "=" : "≈"} ${fmt(height, 2)}`;
    return {
      els: [
        poly([B, A, C], { fill: "a" }), seg(H, L, { tone: "muted" }), seg(H, R, { tone: "muted" }),
        right(L, A, H, "muted"), right(R, A, H, "muted"),
        ticks(A, B, 1, "a"), ticks(A, C, 1, "a"),
        ang(A, B, C, "180° − 2x", { r: 45, tone: "a" }),
        pt(A, "A", "n"), pt(B, "B", "w"), pt(C, "C", "e"),
        dim(B, C, `${base} m`, A, "a"),
        ...(step ? [
          seg(A, H, { tone: "b", dash: true }), right(H, A, C, "b"), pt(H, "H", "s"),
          ang(B, C, A, "x", { r: 29, tone: "b" }), ang(C, A, B, "x", { r: 29, tone: "b" }),
        ] : []),
      ],
      readout: step
        ? [`BH = HC = ${half} m. AH = √(10² − ${half}²) ${heightReadout} m.`,
          base === 16 ? "tan x = AH / BH = 6/8 = 3/4." : `tan x = AH / BH ≈ ${fmt(height / half, 3)}.`]
        : [`AB = AC = 10 m. BC = ${base} m. B ve C açılarının toplamı 2x, her biri x.`],
    };
  },
};

export const rightTriangleOgmApplicationFigures = {
  [rulerTrigTitle]: rulerFigure,
  [towerTrigTitle]: towerFigure,
  [roofTrigTitle]: roofFigure,
} satisfies Record<string, FigureDef>;

const rulerExample: WorkedExample = {
  title: "Cetvelde öbür açının sinüsünü bul",
  prompt: "ABC ve DEF iki benzer dik üçgen. Diklikler C ve F’de, x açısı E’de ve y açısı A’da. tan x = 5/12 ise sin y kaçtır?",
  strategy: "Önce küçük üçgendeki x açısını büyük üçgende bul. y’yi büyük üçgenin diğer dar açısı olarak ele al.",
  steps: [
    { label: "Açıları eşleştir", explanation: "Paralel eğik kenarlar aynı açıyı verir. Küçük E’deki x açısı, büyük üçgende B’dedir.", figureTitle: rulerTrigTitle },
    { label: "Hipotenüsü hesapla", expression: "√(5² + 12²) = 13", explanation: "Oran hesabı için dik kenarların 5 ve 12 katlı birimleri yeterli." },
    { label: "A’nın karşısına bak", expression: "sin y = 12/13", explanation: "y’nin karşısındaki kenar büyük üçgenin yatay kenarıdır." },
  ],
  answer: "sin y = 12/13.",
  check: "x ve y tümler açı olduğundan sin y = cos x = 12/13.",
  pitfall: "x açısının karşısındaki 5 oranını y için de karşı kenar sanmak.",
};

const towerExample: WorkedExample = {
  title: "Telin açısıyla vericiyi ölç",
  prompt: "Vericinin tabanı ile telin yerdeki ucu arası 20 m. Tel yerle 39° açı yapıyor. Verilen tan 39° ≈ 0,8 ile yüksekliği bul.",
  strategy: "Yükseklik açının karşısında, yerdeki 20 m komşudur. Bu iki kenarı tanjant bağlar.",
  steps: [
    { label: "Yer açısına göre kenarları ayır", explanation: "Teli hipotenüs, verici yüksekliğini karşı dik kenar olarak göster.", figureTitle: towerTrigTitle },
    { label: "Oranı yaz", expression: "tan 39° = AB / 20", explanation: "AB tek bilinmeyendir." },
    { label: "Komşu kenarla çarp", expression: "AB ≈ 20 · 0,8 = 16 m", explanation: "0,8 yaklaşık tanjant olduğu için sonuç yaklaşık değerdir." },
  ],
  answer: "Yaklaşık 16 m.",
  check: "16/20 = 0,8, verilen tanjant yaklaşımıyla uyumlu.",
  pitfall: "20 m’yi tel uzunluğu sanıp sinüs kullanmak.",
};

const roofExample: WorkedExample = {
  title: "Çatı eğiminin tanjantını bul",
  prompt: "Çatının iki yan kenarı 10 m, tabanı 16 m. Tepe açısı 180° − 2x. tan x kaçtır?",
  strategy: "Tepe açısı çıkarılınca kalan 2x, iki eş taban açısına bölünür. Dikme, x açılı bir dik üçgen verir.",
  steps: [
    { label: "Taban açılarını yaz", expression: "(180° − (180° − 2x)) / 2 = x", explanation: "İkizkenar üçgende iki taban açısı eşittir.", figureTitle: roofTrigTitle },
    { label: "Yüksekliği bul", expression: "AH = √(10² − 8²) = 6 m", explanation: "Dikme 16 metrelik tabanı 8 ve 8 metreye ayırır." },
    { label: "Tanjantı hesapla", expression: "tan x = 6/8 = 3/4", explanation: "x’in karşısındaki dik kenar yükseklik, komşusundaki dik kenar yarı tabandır." },
  ],
  answer: "tan x = 3/4.",
  check: "6² + 8² = 10², yarım çatının dik üçgeniyle uyumlu.",
  pitfall: "Dik üçgende 16 m’lik bütün tabanı komşu kenar olarak kullanmak.",
};

export const rightTriangleOgmApplicationSupplements = [
  {
    title: rulerTrigTitle,
    figureTitle: rulerTrigTitle,
    appendSection: true as const,
    paragraphs: ["Benzer üçgenlerde oran sabittir. Bir oranı başka açıya taşırken açının karşısındaki kenarı yeniden belirle."],
    summary: "tan x = 5/12 ve x + y = 90° ise sin y = 12/13.",
    examples: [rulerExample],
  },
  {
    title: towerTrigTitle,
    figureTitle: towerTrigTitle,
    appendSection: true as const,
    paragraphs: ["Yatay uzaklık ve yerdeki açı biliniyorsa yüksekliği bu uzaklıkla açının tanjantını çarparak bul."],
    summary: "20 m komşu kenar ve tan 39° ≈ 0,8 ile vericinin yüksekliği yaklaşık 16 m.",
    examples: [towerExample],
  },
  {
    title: roofTrigTitle,
    figureTitle: roofTrigTitle,
    appendSection: true as const,
    paragraphs: ["İkizkenar çatının tepe noktasından tabana indirilen dikme tabanı ortalar. Sonra Pisagor ve tanjantı yarım üçgende kullan."],
    summary: "10 m yan kenar ve 16 m taban için yarım üçgen 6–8–10. Taban açısının tanjantı 3/4.",
    examples: [roofExample],
  },
];
