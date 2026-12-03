import type { Question } from "../domain/model";
import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

const entrySpeed = 40;
const exitSpeed = 20;
const entryWavelength = 8;
const frequency = entrySpeed / entryWavelength;
const exitWavelength = exitSpeed / frequency;

export const waterPassageSourceUrl = "https://dokuman.osym.gov.tr/pdfdokuman/2026/yks/tsk/yks_tyt_2026_kitapcik_d350.pdf#page=39";
export const waterPassageQuestionFields = [
  "Durgun iki bölgede v₁=40, v₂=20 cm/s. Aynı kaynağın ilk dalga boyu 8 cm. İkinci dalga boyu?",
  ["4 cm", "8 cm", "16 cm", "2 cm", "20 cm"],
  "Sınırda kaynak frekansı korunur.",
  "λ₂/λ₁=v₂/v₁=1/2, dolayısıyla λ₂=4 cm. Frekans iki kat veya yarı olmaz.",
] satisfies [string, string[], string, string];

export const waterPassageGuidance = {
  knowledge: [
    "Bu kart sayısal ek pratik. TYT kaynak örneği sürat, frekans ve dalga boyunun değişim yönlerini karşılaştırır.",
    "Dalga sürati, bir tepenin ilerleme süratidir. Dalga boyu, aynı anda görülen ardışık iki tepe arasındaki uzaklıktır.",
    "Kaynak sabit bir ritimle çalışırsa sınırı geçen tepelerin frekansı değişmez. Bir saniyede geçen tepe sayısı f, dalga boyu λ ve sürat v için v = λf.",
  ],
  strategy: "Birinci bölgenin süratini tepe aralığına bölerek ortak frekansı bul. İkinci bölgenin süratini bu frekansa böl.",
  steps: [
    `İlk bölgede f = ${entrySpeed} cm/s ÷ ${entryWavelength} cm = ${frequency} Hz. Durgun sınır bir kaynak gibi yeni tepe üretmez. İkinci bölgede de frekans ${frequency} Hz kalır.`,
    `İkinci bölgede λ₂ = ${exitSpeed} cm/s ÷ ${frequency} Hz = ${exitWavelength} cm. Tepeler ilk bölgeye göre yarı aralıkla ilerler.`,
  ],
  optionReasons: [
    "16 cm ilk dalga boyunu iki katına çıkarır. Hız yarıya düşerken frekans korunur.",
    "2 cm ilk dalga boyunun dörtte biridir. İkinci hız birincinin yarısıdır.",
    "20 sayısı ikinci bölgenin süratidir. Birimi cm/s, sorulan aralığın birimi cm.",
    "20 cm/s, saniyede gelen 5 tepeye bölünür. Her tepe aralığı 4 cm.",
    "8 cm ilk bölgenin tepe aralığıdır. İkinci bölgede aynı frekansla tepeler daha az yol alır.",
  ],
  commonError: "Kaynağın ritmi ile tepelerin arasındaki uzaklığı karıştırmak.",
  check: "4 cm × 5 Hz = 20 cm/s. Sonuç ikinci bölgenin verilen süratini geri verir.",
} satisfies NonNullable<Question["guidance"]>;

const [prompt, options, hint, explanation] = waterPassageQuestionFields;
const answer = 3;
export const waterPassageSnapshot = {
  id: "su-dalgalari-q2",
  prompt,
  options: [...options.slice(2), ...options.slice(0, 2)],
  answer,
  hint,
  explanation,
  guidance: waterPassageGuidance,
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
    rhythm("Ortak frekansı bul", `f₁ = f₂ = ${frequency} Hz`, "Birinci hız tepe aralığına bölününce 5 Hz bulunur. Durgun sınırın iki yanında frekans 5 Hz."),
    {
      ...given,
      title: "İki tepe aralığını aynı ölçekle karşılaştır",
      alt: "Birinci bölgede 8 cm aralıklı tepeler. İkinci bölgede aynı ölçekte 4 cm aralıklı, iki kat sık tepeler. İki tarafta frekans 5 Hz.",
      segments: [...initialCrests, ...solvedCrests, ...layout, ...direction, ...measure(solvedMeasure)],
      labels: [...labels,
        { at: [(solvedMeasure.from + solvedMeasure.to) / 2, 288], text: `${exitWavelength} cm`, anchor: "middle" },
        { at: [240, 343], text: `f₁ = f₂ = ${frequency} Hz`, anchor: "middle" }],
    } satisfies Geometry,
  ],
};
