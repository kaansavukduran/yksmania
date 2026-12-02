import { ang, dim, poly, pt, txt, v, type El, type FigureDef, type V } from "./sectionFigures/figureKit";

export const ogmCongruenceTitle = "Üç eşlik ölçütünü çizimde dene";

function vertex(length: number, degrees: number): V {
  const radians = degrees * Math.PI / 180;
  return v(length * Math.cos(radians), length * Math.sin(radians));
}

const cases = [
  {
    label: "Kenar–açı–kenar", short: "KAK", base: 9, peak: vertex(12, 55),
    sides: ["9", "12", ""], angles: ["55°", ""],
    given: "AB ve DE 9, AC ve DF 12 birim. Bu iki kenarın arasındaki A ve D açıları 55°.",
    result: "Eş verilen iki kenar ve aradaki açı üçgeni belirler. KAK eşliğiyle ABC ≅ DEF.",
  }, {
    label: "Açı–kenar–açı", short: "AKA", base: 6, peak: vertex(6, 50),
    sides: ["6", "", ""], angles: ["50°", "65°"],
    given: "A ve D 50°, B ve E 65°. Bu açıların arasındaki AB ve DE 6 birim.",
    result: "Üçüncü açılar 180° − 50° − 65° = 65°. Ortak uzunluktaki ara kenar ve iki açı AKA eşliğini verir.",
  }, {
    label: "Kenar–kenar–kenar", short: "KKK", base: 4, peak: v(-1.5, Math.sqrt(6 ** 2 - 1.5 ** 2)),
    sides: ["4", "6", "8"], angles: ["", ""],
    given: "AB ve DE 4, AC ve DF 6, BC ve EF 8 birim.",
    result: "Üç çift aynı uzunlukta. KKK eşliğiyle ABC ≅ DEF. Karşılıklı açı ölçüleri de eşittir.",
  },
] as const;

export const ogmCongruenceFigure: FigureDef = {
  caption: "Bir eşlik ölçütü seç. İki üçgenin yönü farklı olsa da karşılıklı verilenler aynı kalır.",
  alt: "Soldaki ABC üçgeni ve sağdaki ters yönlü DEF üçgeni. Seçim, eşliği ispatlamak için verilen kenarları ve açıları değiştirir.",
  picks: cases.map(({ label, short, given }) => ({ label, title: `${short} eşliği`, detail: [given] })),
  steps: ["Verilenleri eşleştir", "Eşliği gerekçelendir"],
  resetStepsOnPick: true,
  draw: (_, step, pick = -1) => {
    const item = cases[Math.max(0, pick)];
    const width = 2 * item.base + 7;
    const [baseLabel, firstSide, secondSide] = item.sides;
    const [firstAngle, secondAngle] = item.angles;
    const triangle = (A: V, B: V, C: V, names: readonly [string, string, string], tone: "a" | "b"): El[] => [
      poly([A, B, C], { fill: tone, tone }),
      pt(A, names[0], "s"), pt(B, names[1], "s"), pt(C, names[2], "n"),
      dim(A, B, baseLabel, C, tone),
      ...(firstSide ? [dim(A, C, firstSide, B, tone)] : []),
      ...(secondSide ? [dim(B, C, secondSide, A, tone)] : []),
      ...(firstAngle ? [ang(A, B, C, firstAngle, { tone })] : []),
      ...(secondAngle ? [ang(B, A, C, secondAngle, { tone })] : []),
    ];
    return {
      els: [
        ...triangle(v(0, 0), v(item.base, 0), item.peak, ["A", "B", "C"], "a"),
        ...triangle(v(width, 0), v(width - item.base, 0), v(width - item.peak[0], item.peak[1]), ["D", "E", "F"], "b"),
        ...cases.map(({ short }, index) => txt(v(width * (0.18 + index * 0.32), item.peak[1] + 2.3), short, "c", { pick: index })),
      ],
      readout: step ? [item.result, "Köşeleri aynı sırada eşleştir: A ↔ D, B ↔ E, C ↔ F."] : [item.given],
    };
  },
};

export const ogmCongruenceSupplement = {
  title: ogmCongruenceTitle, figureTitle: ogmCongruenceTitle, appendSection: true as const,
  paragraphs: ["Eş üçgenlerde karşılıklı kenar uzunlukları ve açı ölçüleri aynıdır. Üçgeni çevirip yansıttığında da bu değerler kalır. Karşılıklı köşeleri önce eşleştir, sonra hangi üç bilginin eşliği kurduğunu söyle."],
  table: {
    layout: "table" as const,
    headers: ["Ölçüt", "Yeterli verilen"],
    rows: [
      ["KAK", "9 ve 12 birim ile aralarındaki 55°"],
      ["AKA", "50° ve 65° ile aralarındaki 6 birim"],
      ["KKK", "4, 6 ve 8 birim"],
    ],
  },
  summary: "KAK iki kenar ve aradaki açı. AKA iki açı ve aradaki kenar. KKK üç karşılıklı eş kenar. Her örnekte A ↔ D, B ↔ E, C ↔ F.",
};
