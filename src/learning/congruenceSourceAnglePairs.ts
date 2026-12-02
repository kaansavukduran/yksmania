import { ang, dim, poly, pt, seg, txt, v, type El, type FigureDef, type V } from "./sectionFigures/figureKit";

export const anglePairSourceTitle = "Verilen kenarın iki ucuna bak";

const cases = [
  { label: "AB 9 birim", angles: [47, 58], side: [0, 1], length: 9 },
  { label: "AC 8 birim", angles: [60, 70], side: [0, 2], length: 8 },
  { label: "BC 7 birim", angles: [50, 60], side: [1, 2], length: 7 },
] as const;
const leftNames = ["A", "B", "C"];
const rightNames = ["D", "E", "F"];
const radians = (degrees: number) => degrees * Math.PI / 180;

export const anglePairSourceFigure: FigureDef = {
  caption: "Bir verilen kenar seç. İki uçtaki açılardan biri eksikse 180° toplamıyla bul ve AKA eşliğini kur.",
  alt: "Birbirinin yansıması olan iki üçgende önce verilen iki açı, sonra üçüncü açı görülür. Son adım eşlikte kullanılan kenarları vurgular.",
  picks: cases.map(({ label, angles: [a, b] }) => ({ label, title: label, detail: [`A ve D ${a}°, B ve E ${b}°.`] })),
  steps: ["Verilen açıları oku", "Üçüncü açıyı hesapla", "Kenarın iki ucunu eşleştir"],
  resetStepsOnPick: true,
  draw: (_, step, pick = -1) => {
    const { angles: [a, b], side: [first, second], length } = cases[pick] ?? cases[0];
    const c = 180 - a - b;
    const angles = [a, b, c];
    const scale = length / Math.sin(radians(angles[3 - first - second]));
    const base = scale * Math.sin(radians(c));
    const ac = scale * Math.sin(radians(b));
    const height = ac * Math.sin(radians(a));
    const peakX = ac * Math.cos(radians(a));
    const width = 2 * Math.max(base, peakX) + 9;
    const triangle = (vertices: readonly [V, V, V], names: string[], tone: "a" | "b"): El[] => {
      const [A, B, C] = vertices;
      const corners = [
        ang(A, B, C, `${a}°`, { tone }),
        ang(B, A, C, `${b}°`, { tone }),
        ang(C, A, B, `${c}°`, { tone }),
      ];
      return [
        poly([A, B, C], { fill: tone, tone }),
        ...corners.filter((_, index) => step === 0 ? index !== 2 : step === 1 || index === first || index === second),
        dim(vertices[first], vertices[second], String(length), vertices[3 - first - second], tone),
        ...(step === 2 ? [seg(vertices[first], vertices[second], { tone, bold: true })] : []),
        pt(A, names[0], "sw"), pt(B, names[1], "se"), pt(C, names[2], "n"),
      ];
    };
    const statements = [
      `A ve D ${a}°, B ve E ${b}°. ${leftNames[first]}${leftNames[second]} ve ${rightNames[first]}${rightNames[second]} ${length} birim.`,
      `C ve F eşit. 180° − ${a}° − ${b}° = ${c}°.`,
      `${leftNames[first]} ↔ ${rightNames[first]} ve ${leftNames[second]} ↔ ${rightNames[second]}. Bu açı çiftleri ${leftNames[first]}${leftNames[second]} ile ${rightNames[first]}${rightNames[second]} kenarlarının uçlarında. ABC ≅ DEF (AKA).`,
    ];
    return {
      els: [
        ...triangle([v(0, 0), v(base, 0), v(peakX, height)], leftNames, "a"),
        ...triangle([v(width, 0), v(width - base, 0), v(width - peakX, height)], rightNames, "b"),
        ...cases.map(({ side: [start, end] }, index) =>
          txt(v(width * (0.2 + index * 0.3), height + 2.5), `${leftNames[start]}${leftNames[end]}`, "c", { pick: index }),
        ),
      ],
      readout: [statements[step]],
    };
  },
};

export const anglePairSourceSupplement = {
  title: anglePairSourceTitle,
  figureTitle: anglePairSourceTitle,
  appendSection: true as const,
  paragraphs: [
    "AKA için iki karşılıklı açıyı ve aralarındaki eş kenarı bul. AB verilmişse A ve B açılarını kullan. AC veya BC verilmişse, C açısını üçgenin iç açıları toplamından hesapla.",
    "Örneğin A = 50°, B = 60° ve BC = 7 ise C = 70°. BC kenarının uçları B ve C’dir. Diğer üçgende E = 60°, F = 70° ve EF = 7 olduğunda AKA ile eşlik kurulur.",
  ],
  summary: "Önce eş verilen kenarı seç. Kenarın iki ucundaki açılar karşılıklı eşse AKA uygulanır. Eksik açı 180° toplamından bulunur.",
};
