import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

export const inertElectrodeQuestionId = "elektrokimyasal-piller-022a-6";

type Diagram = Extract<SourceQuestionFigureSpec, { kind: "geometry" }>;

const apparatus = {
  kind: "geometry",
  title: "Çinko ve platin yarı hücreleri",
  alt: "Solda Zn elektrodu ve Zn²⁺ çözeltisi, sağda Pt elektrodu ve H⁺ içeren çözelti. Üstte tel, kaplar arasında tuz köprüsü var. Verilen katot yarı tepkimesi 2 H⁺ + 2 e⁻ → H₂.",
  caption: "Ters U biçimli tuz köprüsü.",
  viewBox: [0, 0, 440, 354],
  segments: [
    { from: [101, 67], to: [339, 67] },
    { from: [101, 67], to: [101, 211] },
    { from: [339, 67], to: [339, 211] },
    { from: [29, 169], to: [29, 277] },
    { from: [29, 277], to: [174, 277] },
    { from: [174, 277], to: [174, 169] },
    { from: [266, 169], to: [266, 277] },
    { from: [266, 277], to: [411, 277] },
    { from: [411, 277], to: [411, 169] },
    { from: [29, 189], to: [174, 189], dashed: true },
    { from: [266, 189], to: [411, 189], dashed: true },
    { from: [155, 221], to: [155, 149] },
    { from: [155, 149], to: [285, 149] },
    { from: [285, 149], to: [285, 221] },
  ],
  labels: [
    { at: [220, 45], text: "Dış tel", anchor: "middle" },
    { at: [79, 135], text: "Zn", anchor: "end" },
    { at: [361, 135], text: "Pt", anchor: "start" },
    { at: [101, 258], text: "Zn²⁺", anchor: "middle" },
    { at: [339, 258], text: "H⁺", anchor: "middle" },
    { at: [220, 331], text: "2 H⁺ + 2 e⁻ → H₂", anchor: "middle" },
  ],
} satisfies Diagram;

const hintFigure: SourceQuestionFigureSpec = {
  kind: "table",
  title: "Katottaki türlerin görevleri",
  alt: "Katot kabını bul. Çözeltide verilen H⁺ ile telin bağlı olduğu Pt yüzeyini ayrı izle. Katot tepkimesinde ok sonrasına bak.",
  headers: ["Verilen", "Neyi izle?"],
  rows: [
    ["Katot yarı tepkimesi", "Okun sağındaki ürünü"],
    ["Pt elektrodu", "Yarı denklemde yazılı maddeleri"],
  ],
};

const stepFigures: readonly SourceQuestionFigureSpec[] = [
  {
    ...apparatus,
    title: "Hidrojenin oluştuğu yüzey",
    caption: "Kabarcıklar H₂ gazını gösterir.",
    alt: "Pt yüzeyinin çevresindeki H₂ kabarcıkları verilen katot tepkimesinin gaz ürününü gösterir. Elektronlar Zn tarafından Pt tarafına dış telden ilerler.",
    circles: [
      { center: [350, 206], radius: 7, emphasis: true },
      { center: [363, 188], radius: 6, emphasis: true },
      { center: [350, 172], radius: 5, emphasis: true },
    ],
    segments: [
      ...apparatus.segments,
      { from: [167, 77], to: [274, 77], emphasis: true },
      { from: [262, 69], to: [274, 77], emphasis: true },
      { from: [262, 85], to: [274, 77], emphasis: true },
    ],
  },
  {
    kind: "table",
    title: "Gaz ürünü ile metal kaplamayı ayır",
    alt: "Bu katotta çözelti içindeki H⁺ azalır ve H₂ gazı oluşur. Pt iletken yüzeydir. Verilen yarı tepkime metal birikimi içermez.",
    headers: ["Gösterilen", "Katotta ne olur?"],
    rows: [
      ["H⁺", "Elektron alır."],
      ["H₂", "Gaz olarak oluşur."],
      ["Pt", "Elektron aktarımına yüzey sağlar."],
    ],
  },
];

export const inertElectrodeQuestionFigures = { figure: apparatus, hintFigure, stepFigures };
