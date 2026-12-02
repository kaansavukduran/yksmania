import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";
import { hump } from "./sectionFigures/chemistryFigures059Kinetics";

export const reactionPathQuestionId = "f019-chem-ayt-tepkime-hizi-10";

const start = 20;
const peak = 50;
const end = -10;
const energyY = (energy: number) => 218 - 2.75 * energy;
const curve = hump(110, 292, energyY(start), energyY(peak), energyY(end), 40);

const figure: SourceQuestionFigureSpec = {
  kind: "geometry",
  title: "Alternatif yolun enerji düzeyleri",
  alt: "Düşey eksen kilojul bölü mol cinsinden enerji. Eğri 20’de başlar, 50’de tepe yapar ve eksi 10’da biter.",
  caption: null,
  viewBox: [0, 0, 360, 350],
  labels: [
    { at: [158, 49], text: "E (kJ/mol)" },
    ...[peak, start, end].map((energy) => ({
      at: [91, energyY(energy) + 12] as const,
      text: String(energy).replace("-", "−"),
      anchor: "end" as const,
    })),
    { at: [198, 322], text: "Tepkime yolu" },
  ],
  segments: [
    { from: [102, 271], to: [102, 66] },
    { from: [102, 271], to: [328, 271] },
    { from: [320, 266], to: [328, 271] },
    { from: [320, 276], to: [328, 271] },
    { from: [97, 74], to: [102, 66] },
    { from: [107, 74], to: [102, 66] },
    ...[[peak, 201], [start, 116], [end, 292]].map(([energy, x]) => ({
      from: [96, energyY(energy)] as const,
      to: [x, energyY(energy)] as const,
      dashed: true,
    })),
    ...curve.slice(1).map((to, index) => ({ from: curve[index], to, emphasis: true })),
  ],
};

const hintFigure: SourceQuestionFigureSpec = {
  kind: "table",
  title: "Üç ölçüm için iki düzey seç",
  alt: "İleri ve geri engelin bitişi tepe. İleri engelin başlangıcı giren, geri engelin başlangıcı ürün. Toplam entalpi değişimi ürün eksi giren.",
  headers: ["Aranan", "Grafikteki fark"],
  rows: [["İleri engel", "Tepe − giren"], ["Geri engel", "Tepe − ürün"], ["ΔH", "Ürün − giren"]],
};

const stepFigures: readonly SourceQuestionFigureSpec[] = [
  {
    kind: "table",
    title: "İleri engel için ilk yükseliş",
    alt: "Tepe 50, giren 20. İleri engel 30 kilojul bölü mol.",
    headers: ["Okuma", "Enerji"],
    rows: [["Tepe − giren", `50 − 20 = ${peak - start} kJ/mol`]],
  },
  {
    kind: "table",
    title: "Geri engeli üründen ölç",
    alt: "Tepe 50, ürün eksi 10. Geri engel 60 kilojul bölü mol.",
    headers: ["Okuma", "Enerji"],
    rows: [["Tepe − ürün", `50 − (−10) = ${peak - end} kJ/mol`]],
  },
  {
    kind: "table",
    title: "Entalpi için tepeyi kullanma",
    alt: "Ürün eksi 10, giren 20. Toplam değişim eksi 30 kilojul bölü mol.",
    headers: ["Okuma", "Enerji"],
    rows: [["Ürün − giren", `−10 − 20 = ${String(end - start).replace("-", "−")} kJ/mol`]],
  },
];

export const reactionPathQuestionFigures = { figure, hintFigure, stepFigures };
