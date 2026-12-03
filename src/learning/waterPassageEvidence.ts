import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

const entrySpeed = 40;
const exitSpeed = 20;
const entryWavelength = 8;
const frequency = entrySpeed / entryWavelength;
const exitWavelength = exitSpeed / frequency;

export const waterPassageSourceUrl = "https://dokuman.osym.gov.tr/pdfdokuman/2026/yks/tsk/yks_tyt_2026_kitapcik_d350.pdf#page=39";
const waterPassageQuestionFields = [
  "Durgun iki bölgede v₁=40, v₂=20 cm/s. Aynı kaynağın ilk dalga boyu 8 cm. İkinci dalga boyu?",
  ["4 cm", "8 cm", "16 cm", "2 cm", "20 cm"],
  "Sınırda kaynak frekansı korunur.",
  "λ₂/λ₁=v₂/v₁=1/2, dolayısıyla λ₂=4 cm. Frekans iki kat veya yarı olmaz.",
] satisfies [string, string[], string, string];

const [prompt, options, hint, explanation] = waterPassageQuestionFields;
const answer = 3;
export const waterPassageSnapshot = {
  id: "su-dalgalari-q2",
  prompt,
  options: [...options.slice(2), ...options.slice(0, 2)],
  answer,
  hint,
  explanation,
};

type Geometry = Extract<SourceQuestionFigureSpec, { kind: "geometry" }>;
type Segment = NonNullable<Geometry["segments"]>[number];
const boundaryX = 240;
const pixelsPerCm = 8;
const top = 118;
const bottom = 226;
const crest = (x: number): Segment => ({ from: [x, top], to: [x, bottom] });
const firstCrestX = (index: number) => boundaryX - index * entryWavelength * pixelsPerCm;
const secondCrestX = (index: number) => boundaryX + index * exitWavelength * pixelsPerCm;
const initialCrests = [1, 2, 3].map(index => crest(firstCrestX(index)));
const solvedCrests = [1, 2, 3, 4, 5, 6].map(index => crest(secondCrestX(index)));
const initialMeasure = { from: firstCrestX(2), to: firstCrestX(1) };
const solvedMeasure = { from: secondCrestX(3), to: secondCrestX(4) };

function measure({ from, to }: { from: number; to: number }): Segment[] {
  return [
    { from: [from, 242], to: [to, 242], emphasis: true },
    { from: [from, 230], to: [from, 254], emphasis: true },
    { from: [to, 230], to: [to, 254], emphasis: true },
  ];
}
const labels: NonNullable<Geometry["labels"]> = [
  { at: [120, 40], text: "1. bölge", anchor: "middle" },
  { at: [360, 40], text: "2. bölge", anchor: "middle" },
  { at: [120, 77], text: `${entrySpeed} cm/s`, anchor: "middle" },
  { at: [360, 77], text: `${exitSpeed} cm/s`, anchor: "middle" },
  { at: [(initialMeasure.from + initialMeasure.to) / 2, 288], text: `${entryWavelength} cm`, anchor: "middle" },
];
const layout: Segment[] = [
  { from: [boundaryX, 87], to: [boundaryX, 310], dashed: true },
  ...measure(initialMeasure),
];
const direction: Segment[] = [
  { from: [83, 100], to: [192, 100], emphasis: true },
  { from: [192, 100], to: [179, 92], emphasis: true },
  { from: [192, 100], to: [179, 108], emphasis: true },
];
const given: Geometry = {
  kind: "geometry",
  title: "İki su bölgesi ve ilk tepe aralığı",
  alt: "Dalga soldan sağa geçiyor. Birinci bölgede sürat 40 cm/s, ardışık tepe aralığı 8 cm. İkinci bölgede sürat 20 cm/s ve tepe aralığı bilinmiyor.",
  viewBox: [0, 0, 480, 360],
  segments: [...initialCrests, ...layout, ...direction],
  labels: [...labels, { at: [360, 288], text: "λ₂ = ?", anchor: "middle" }],
};

function rhythm(title: string, value: string, alt: string): Geometry {
  return {
    ...given,
    title,
    alt,
    labels: [...labels, { at: [360, 288], text: "λ₂ = ?", anchor: "middle" }, { at: [240, 343], text: value, anchor: "middle" }],
  };
}

export const waterPassageFigures = {
  figure: given,
  hintFigure: rhythm("Sınırın iki yanında kaynak ritmi", "f₁ = f₂", "İki bölgenin tepe geçiş ritmi aynıdır. İkinci tepe aralığı henüz bilinmiyor."),
  stepFigures: [
    rhythm("İki süratin oranını kur", "v₂ / v₁ = 20 / 40", "İkinci bölgenin sürati birincinin yarısıdır. İkinci tepe aralığı ortak kaynak frekansıyla belirlenir."),
    {
      ...given,
      title: "İki tepe aralığını aynı ölçekle karşılaştır",
      alt: "Birinci bölgede 8 cm aralıklı tepeler. İkinci bölgede aynı ölçekte 4 cm aralıklı, iki kat sık tepeler. İki tarafta frekans 5 Hz.",
      segments: [...initialCrests, ...solvedCrests, ...layout, ...direction, ...measure(solvedMeasure)],
      labels: [...labels,
        { at: [(solvedMeasure.from + solvedMeasure.to) / 2, 288], text: `${exitWavelength} cm`, anchor: "middle" },
        { at: [240, 343], text: `f₁ = f₂ = ${frequency} Hz`, anchor: "middle" }],
    } satisfies Geometry,
    {
      kind: "table",
      title: "Ortak frekansla sonucu denetle",
      alt: "Her iki bölgede sürat dalga boyuna bölününce frekans saniyede beş çıkar.",
      headers: ["Bölge", "Sürat ÷ dalga boyu", "Frekans"],
      rows: [
        ["Birinci", `${entrySpeed} ÷ ${entryWavelength}`, `${frequency} Hz`],
        ["İkinci", `${exitSpeed} ÷ ${exitWavelength}`, `${frequency} Hz`],
      ],
    } satisfies SourceQuestionFigureSpec,
  ],
};
