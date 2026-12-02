import { add, dim, lerp, mul, par, poly, pt, txt, v, type El, type FigureDef } from "./sectionFigures/figureKit";

export const similarityMethodsTitle = "Benzerlikte ilk oranı seç";

const cases = [
  {
    token: "Kenar", label: "Karşılıklı kenarlar",
    prompt: "ABC ∼ DEF. AB = 8, DE = 12 ve EF = 15 birim. BC kaç birim?",
    operation: "Küçük / büyük oranı AB/DE = 8/12 = 2/3. BC’nin karşılığını EF üzerinde bul.",
    answer: "BC = 15 · 2/3 = 10 birim. 8/12 ile 10/15 aynı yönde 2/3.",
  }, {
    token: "Alan", label: "Alandan kenara",
    prompt: "Benzer üçgenlerin alanları 16 ve 36 birim². Büyükteki 21 birimlik kenarın karşılığı kaç birim?",
    operation: "Alan oranı 16/36 = 4/9, uzunluk oranı √(4/9) = 2/3.",
    answer: "Küçük kenar = 21 · 2/3 = 14 birim. (14/21)² = 16/36.",
  }, {
    token: "Kesit", label: "İç paralel kesit",
    prompt: "D, AB’nin üzerinde ve E, AC’nin üzerinde. DE ∥ BC, AD = 6, DB = 4 ve BC = 15 birim. DE kaç birim?",
    operation: "Önce bütün AB’yi bul: 6 + 4 = 10. Uzunluk oranı AD/AB = 6/10.",
    answer: "DE = 15 · 6/10 = 9 birim. DE/BC = AD/AB = 3/5.",
  }, {
    token: "Şerit", label: "Alt bölgeden bütüne",
    prompt: "Tepedeki benzer üçgen tüm üçgen alanının 9/25’i. Alt bölge 64 birim². Bütün alan kaç birim²?",
    operation: "Alt bölgenin payı 1 − 9/25 = 16/25. 64 birim² bu paya karşılık gelir.",
    answer: "Bütün alan = 64 · 25/16 = 100 birim². Tepede 36, alt bölgede 64 birim² vardır.",
  },
] as const;

function pairDrawing(index: number, step: number): { els: El[]; width: number; height: number } {
  const usingArea = index === 1;
  const base = usingArea ? 21 : 15;
  const largeHeight = usingArea ? 2 * 36 / base : Math.sqrt(12 ** 2 - 4 ** 2);
  const apexX = usingArea ? 7 : 4;
  const k = 2 / 3;
  const bigOffset = v(base * k + 4, 0);
  const large = [v(apexX, largeHeight), v(0, 0), v(base, 0)];
  const [A, B, C] = large.map((point) => mul(point, k));
  const [D, E, F] = large.map((point) => add(point, bigOffset));
  const els = [
    poly([A, B, C], { fill: "a" }), poly([D, E, F], { fill: "b" }),
    pt(A, "A", "n"), pt(B, "B", "sw"), pt(C, "C", "se"), pt(D, "D", "n"), pt(E, "E", "sw"), pt(F, "F", "se"),
    dim(B, C, step === 2 ? String(base * k) : "?", A, "a"), dim(E, F, String(base), D, "b"),
    ...(usingArea ? [txt(v(base * k * 0.68, largeHeight * k + 1.2), "16 br²", "c", { tone: "a" }),
      txt(v(bigOffset[0] + base * 0.7, largeHeight + 1.2), "36 br²", "c", { tone: "b" })]
      : [dim(A, B, "8", C, "a"), dim(D, E, "12", F, "b")]),
  ];
  return { els, width: F[0], height: largeHeight };
}

function parallelDrawing(index: number, step: number): { els: El[]; width: number; height: number } {
  const usingArea = index === 3;
  const base = 15;
  const height = usingArea ? 2 * 100 / base : Math.sqrt(10 ** 2 - 3 ** 2);
  const A = v(3, height), B = v(0, 0), C = v(base, 0);
  const D = lerp(A, B, 3 / 5), E = lerp(A, C, 3 / 5);
  const els: El[] = [
    poly([A, B, C], { fill: "a" }), poly(usingArea ? [D, B, C, E] : [A, D, E], { fill: "b", tone: "b" }),
    par(D, E), par(B, C), pt(A, "A", "n"), pt(B, "B", "sw"), pt(C, "C", "se"), pt(D, "D", "w"), pt(E, "E", "ne"),
  ];
  if (usingArea) {
    els.push(txt(v(5.9, height * 0.65), step === 2 ? "36 br²" : "Alan payı 9/25", "c", { tone: "a" }),
      txt(v(7.2, height * 0.15), "64 br²", "c", { tone: "b" }));
  } else {
    els.push(dim(A, D, "6", E), dim(D, B, "4", C), dim(B, C, "15", A), dim(D, E, step === 2 ? "9" : "?", A, "b"));
  }
  return { els, width: base, height };
}

export const similarityMethodsFigure: FigureDef = {
  caption: "Verilen türünü seç. Karşılıklı kenarı, uygun alan oranını ya da bir parçanın bütününü çizimde bul.",
  alt: "Seçime göre iki benzer üçgen veya paralel kesitli tek üçgen gösterilir. Noktalar ve verilen uzunluklar ayrı etiketlenir.",
  picks: cases.map(({ label, prompt }) => ({ label, title: label, detail: [prompt] })),
  steps: ["Verilenleri oku", "İlk oranı kur", "Sonucu denetle"],
  resetStepsOnPick: true,
  draw: (_, step, pick = -1) => {
    const index = Math.max(0, pick);
    const entry = cases[index];
    const shape = index < 2 ? pairDrawing(index, step) : parallelDrawing(index, step);
    return {
      els: [...shape.els, ...cases.map(({ token }, i) => txt(
        v(shape.width * (0.12 + (i % 2) * 0.76), shape.height + shape.width * (i < 2 ? 0.27 : 0.11)),
        token, "c", { pick: i },
      ))],
      readout: [[entry.prompt], [entry.operation], [entry.answer]][step],
    };
  },
};

export const similarityMethodsSupplement = {
  title: similarityMethodsTitle, figureTitle: similarityMethodsTitle, appendSection: true as const,
  paragraphs: ["Önce sorunun bir uzunluk, alan veya parça oranı verip vermediğine bak. Bütün oranları aynı yönde yaz. Alanla kenar arasında geçerken kareyi ya da pozitif karekökü kullan."],
  table: {
    layout: "table" as const,
    headers: ["Verilen", "İlk işlem"],
    rows: [
      ["AB 8, DE 12, EF 15", "AB/DE = 8/12 = 2/3"],
      ["Alanlar 16 ve 36, büyük kenar 21", "Boy oranı √(16/36) = 2/3"],
      ["DE ∥ BC, AD 6, DB 4, BC 15", "AB = 6 + 4 = 10. AD/AB = 6/10"],
      ["Tepedeki alan payı 9/25, alt bölge 64", "Alt bölge payı 1 − 9/25 = 16/25"],
    ],
  },
  summary: "Karşılıklı kenarların oranı k, alan oranı k². Paralel kesitte parçayı bütünle eşleştir. Alt bölgenin payını bulmak için tepedeki payı 1’den çıkar.",
};
