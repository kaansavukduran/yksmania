import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";
import { beamLoad, beamSpan, beamWeight, exampleLoadPosition, torqueBeamAt } from "./torqueBeamModel";

type Geometry = Extract<SourceQuestionFigureSpec, { kind: "geometry" }>;
type Segment = NonNullable<Geometry["segments"]>[number];

export const torqueBeamQuestionSnapshot = {
  id: "f018-tork-denge-6",
  prompt: "4 m türdeş çubuk 40 N; uçlardaki A/B destekleri yukarı. A’dan 3 m’de 60 N aşağı yük var. B tepkisi?",
  options: ["35 N", "50 N", "65 N", "75 N", "100 N"],
  answer: 2,
  hint: "A’dan moment:4RB=40·2+60·3.",
  explanation: "RB=260/4=65 N; RA=100−65=35 N. Türdeş çubuğun ağırlığı da toplam momente girer.",
};

export const torqueBeamSourceUrl = "https://dokuman.osym.gov.tr/pdfdokuman/2026/YKS/TSK/yks_ayt_2026_kitapcik_kt12.pdf#page=40";

const model = torqueBeamAt(exampleLoadPosition);
const scale = 94;
const forceScale = 1.6;
const x = (distance: number) => 77 + distance * scale;
const level = 185;

function verticalArrow(at: number, from: number, tip: number): Segment[] {
  const tail = tip - Math.sign(tip - from) * 10;
  return [
    { from: [at, from], to: [at, tip], emphasis: true },
    { from: [at - 5, tail], to: [at, tip], emphasis: true },
    { from: [at + 5, tail], to: [at, tip], emphasis: true },
  ];
}
function support(at: number): Segment[] {
  return [
    { from: [at - 12, level + 20], to: [at, level] },
    { from: [at, level], to: [at + 12, level + 20] },
    { from: [at - 12, level + 20], to: [at + 12, level + 20] },
  ];
}
function measure(end: number, at: number): Segment[] {
  return [
    { from: [x(0), at], to: [x(end), at], dashed: true },
    { from: [x(0), at - 6], to: [x(0), at + 6] },
    { from: [x(end), at - 6], to: [x(end), at + 6] },
  ];
}
const beamAndLoads = [
  { from: [x(0), level], to: [x(beamSpan), level] } satisfies Segment,
  ...support(x(0)), ...support(x(beamSpan)),
  ...verticalArrow(x(model.weightPosition), level - beamWeight * forceScale, level),
  ...verticalArrow(x(model.loadPosition), level - beamLoad * forceScale, level),
  ...measure(model.weightPosition, 302),
  ...measure(model.loadPosition, 373),
  ...measure(beamSpan, 444),
];
const beam: Geometry = {
  kind: "geometry",
  title: "İki destek üzerindeki çubuk ve yük",
  alt: "A ve B destekleri 4 metre arayla. Tepki kuvvetleri yukarı yönlü. A’dan 2 metre ötede çubuğun 40 newton ağırlığı, 3 metre ötede 60 newtonluk yük aşağı yönlüdür.",
  caption: "Aşağı oklar verilen kuvvetlerle orantılıdır. Tepki okları yönü gösterir.",
  viewBox: [0, 0, 530, 470],
  segments: [
    ...beamAndLoads,
    ...verticalArrow(x(0), level, 79),
    ...verticalArrow(x(beamSpan), level, 79),
  ],
  labels: [
    { at: [x(0), 65], text: "Rₐ", anchor: "middle" },
    { at: [x(beamSpan), 65], text: "Rᵦ", anchor: "middle" },
    { at: [x(model.weightPosition) - 68, 129], text: `${beamWeight} N`, anchor: "middle" },
    { at: [x(model.loadPosition) - 22, 72], text: `${beamLoad} N`, anchor: "middle" },
    { at: [x(0), 249], text: "A", anchor: "middle" },
    { at: [x(beamSpan), 249], text: "B", anchor: "middle" },
    { at: [x(model.weightPosition / 2), 288], text: `${model.weightPosition} m`, anchor: "middle" },
    { at: [x(model.loadPosition / 2), 359], text: `${model.loadPosition} m`, anchor: "middle" },
    { at: [x(beamSpan / 2), 430], text: `${beamSpan} m`, anchor: "middle" },
  ],
};
export const torqueBeamQuestionFigures = {
  figure: beam,
  hintFigure: {
    ...beam,
    title: "A desteğini eksen seç",
    alt: "A desteğinin noktası belirginleştirilmiştir. A’daki yukarı tepkinin A’ya göre kolu sıfırdır. İki düşey yükün ve B’nin kollarını A’dan oku.",
    caption: "Önce A’dan her kuvvetin etki doğrusuna olan yatay uzaklığı bul.",
    circles: [{ center: [x(0), level], radius: 9, emphasis: true }],
  },
  stepFigures: [
    {
      kind: "table",
      title: "Saat yönündeki iki moment",
      alt: "Her aşağı yönlü yük için kuvveti A’ya olan dik uzaklıkla çarp.",
      headers: ["Kuvvet", "A’dan kol", "Moment"],
      rows: [
        [`${beamWeight} N`, `${model.weightPosition} m`, `${model.weightMoment} N·m`],
        [`${beamLoad} N`, `${model.loadPosition} m`, `${model.loadMoment} N·m`],
      ],
    },
    {
      kind: "table",
      title: "B’nin momenti iki yükü dengeler",
      alt: "Saat yönündeki toplam moment ile B’nin ters yöndeki momenti eşittir.",
      headers: ["Dönme yönü", "Moment"],
      rows: [
        ["Saat yönü", `${model.clockwiseMoment} N·m`],
        ["Saatin tersi", `${beamSpan} m × Rᵦ`],
        ["B tepkisi", `${model.reactionB} N`],
      ],
    },
    {
      ...beam,
      title: "İki tepki toplam ağırlığı taşır",
      alt: `A’da yukarı ${model.reactionA} ve B’de yukarı ${model.reactionB} newton. Aşağı toplam ${model.totalWeight} newton. Kuvvetler dengede.`,
      caption: `${model.reactionA} N + ${model.reactionB} N = ${beamWeight} N + ${beamLoad} N.`,
      segments: [
        ...beamAndLoads,
        ...verticalArrow(x(0), level, level - model.reactionA * forceScale),
        ...verticalArrow(x(beamSpan), level, level - model.reactionB * forceScale),
      ],
      labels: beam.labels!.map(label => label.text === "Rₐ"
        ? { ...label, at: [x(0), 114], text: `${model.reactionA} N` }
        : label.text === "Rᵦ" ? { ...label, text: `${model.reactionB} N` } : label),
    },
  ],
} satisfies { figure: Geometry; hintFigure: Geometry; stepFigures: SourceQuestionFigureSpec[] };
