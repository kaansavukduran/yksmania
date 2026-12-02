import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

export const springSpeedQuestionId = "f022-basit-harmonik-hareket-2";
const amplitude = 10;
const displacement = 6;
const angularFrequency = 4;
const squareDifference = amplitude ** 2 - displacement ** 2;
const speed = angularFrequency * Math.sqrt(squareDifference);
const axisY = 148;
const x = (cm: number) => 160 + 10 * cm;

const figure: SourceQuestionFigureSpec = {
  kind: "geometry",
  title: "Yay salınımında verilen konumlar",
  alt: `Konum ekseni santimetre cinsinden. Sol dönüş −${amplitude}, denge 0, sağ dönüş +${amplitude}. Cisim +${displacement} cm işaretinde.`,
  caption: null,
  viewBox: [0, 0, 320, 236],
  segments: [
    { from: [25, axisY], to: [296, axisY] },
    { from: [287, axisY - 7], to: [296, axisY] },
    { from: [287, axisY + 7], to: [296, axisY] },
    ...[-amplitude, 0, amplitude].map((cm) => ({
      from: [x(cm), axisY - 8] as const, to: [x(cm), axisY + 8] as const,
    })),
  ],
  circles: [{ center: [x(displacement), axisY], radius: 8, emphasis: true }],
  labels: [
    { at: [x(-amplitude), 206], text: `−${amplitude}` },
    { at: [x(0), 206], text: "0" },
    { at: [x(amplitude), 206], text: `+${amplitude}` },
    { at: [x(displacement), 113], text: `+${displacement} cm` },
    { at: [x(0), 53], text: "x (cm)" },
  ],
};

const hintFigure: SourceQuestionFigureSpec = {
  kind: "table",
  title: "Genliği ve uzanımı ayır",
  alt: "Genlik denge ile dönüş noktası arasındaki uzaklıktır. Uzanım cismin dengeye göre işaretli konumudur. İkisi de santimetre.",
  headers: ["Sembol", "Bu soruda"],
  rows: [["A", `Denge ile dönüş arasındaki ${amplitude} cm`], ["x", `Dengeye göre +${displacement} cm`]],
};

const stepFigures: readonly SourceQuestionFigureSpec[] = [
  {
    kind: "table",
    title: "Uzunlukların karelerini karşılaştır",
    alt: `Genliğin karesi 100, uzanımın karesi 36. Fark ${squareDifference} santimetrekare.`,
    headers: ["İşlem", "Değer"],
    rows: [["A²", `${amplitude ** 2} cm²`], ["x²", `${displacement ** 2} cm²`], ["A² − x²", `${squareDifference} cm²`]],
  },
  {
    kind: "table",
    title: "Karekökten sürate geç",
    alt: `Farkın karekökü 8 santimetre. 4 ile çarpınca sürat ${speed} santimetre bölü saniye.`,
    headers: ["İşlem", "Sonuç"],
    rows: [["√(A² − x²)", `${Math.sqrt(squareDifference)} cm`], ["ω × √(A² − x²)", `${speed} cm/s`]],
  },
  {
    kind: "table",
    title: "İki geçişte aynı sürat",
    alt: "Aynı konumdan sağa ve sola geçilebilir. Hızın işareti değişir ve sürati aynıdır.",
    headers: ["Yön", "Hız", "Sürat"],
    rows: [["Sağa", `+${speed} cm/s`, `${speed} cm/s`], ["Sola", `−${speed} cm/s`, `${speed} cm/s`]],
  },
];

export const springSpeedQuestionFigures = { figure, hintFigure, stepFigures };
