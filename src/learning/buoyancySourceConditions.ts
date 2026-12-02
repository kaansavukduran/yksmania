import type { PastExamReference } from "../domain/pastExams";
import type { ExamTeachingCase } from "./pastExamCases";
import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

export const buoyancySourceConditionsTitle = "Aynı cisimde üç batma koşulunu karşılaştır";
export const buoyancyConditions = [
  { id: "floating", label: "Serbest yüzer", detail: "Dış destek yok. Cisim yüzeyde dengede." },
  { id: "released", label: "Tam batık bırakıldı", detail: "Cisim ilk anda tamamen sıvıda. İp ve destek yok." },
  { id: "tethered", label: "Alttan ipe bağlı", detail: "İp hafif cismi tam batık ve dengede tutuyor." },
] as const;

export type BuoyancyCondition = (typeof buoyancyConditions)[number]["id"];

const weightNewtons = 5.5;
const totalLitres = 1;
const gravity = 10;

export function sourceBuoyancyState(density: number, condition: BuoyancyCondition) {
  const floating = condition === "floating";
  const displacedLitres = floating ? weightNewtons * 1000 / (density * gravity) : totalLitres;
  const buoyancyNewtons = floating ? weightNewtons : density / 1000 * gravity * displacedLitres;
  const downwardTension = condition === "tethered" ? buoyancyNewtons - weightNewtons : 0;
  const upwardsNet = buoyancyNewtons - weightNewtons - downwardTension;
  return { displacedLitres, buoyancyNewtons, weightNewtons, downwardTension, upwardsNet };
}

export const buoyancyConditionsSupplement = {
  title: buoyancySourceConditionsTitle,
  figureTitle: buoyancySourceConditionsTitle,
  appendSection: true as const,
  paragraphs: [
    "Aynı blok üç biçimde incelenir. Serbest yüzmede kaldırma ağırlıkla dengededir. Tam batık bırakıldığı ilk anda bir kuvvet farkı varsa blok ivmelenir. Alttan ip bağlıysa gerilme de aşağı yönlüdür.",
    "Özkütleyi artırınca serbest blok daha az batar. Tam batık blokta batan hacim bütün blok kadardır, dolayısıyla yoğunluk artınca kaldırma büyür. İp varsa dengeyi sağlayan gerilme de büyür.",
    "Şekilde su çizgisi bloğun sıvı içinde kalan payını gösterir. Kuvvet oklarının boyları aynı ölçeği kullanır. Sayısal karşılaştırma ek pratiktir.",
  ],
  table: {
    layout: "table" as const,
    headers: ["Durum", "Kuvvetler", "Önce kontrol et"],
    rows: [
      ["Serbest yüzer ve dengede", "Fk = G", "İp veya dış destek yok mu?"],
      ["Tam batık ve bırakıldı", "İlk net kuvvet Fk − G", "Yalnız ilk an mı inceleniyor?"],
      ["Alttan iple tam batık ve dengede", "Fk = G + T", "İp cismi aşağı mı çekiyor?"],
    ],
  },
  summary: "Serbest yüzmede Fk = G ve yoğunluk artınca batan hacim azalır. Tam batık ve serbest bırakılan blokta ilk net Fk − G. Alttan bağlı ve dengede Fk = G + T.",
};

export const buoyancy2020Reference: PastExamReference = {
  id: "2020-TYT-FEN-3",
  bookletId: "2020-tyt",
  test: "Fen Bilimleri",
  question: 3,
  page: 37,
  answerPage: 44,
  answer: "A",
  topicIds: ["detail-126"],
  title: "Serbest yüzen cisimde yoğunluk değişimi",
  connection: "Kabın içinde dış destek almadan yüzen cisim ile batan hacim ve kaldırma kuvveti ilişkisi.",
  solution: [
    "Tuz çözündükten sonra sıvının özkütlesi artar. Cisim hâlâ dış destek olmadan serbest yüzmektedir.",
    "Cismin ağırlığı aynı kaldığından dengedeki kaldırma kuvveti değişmez.",
    "Daha yoğun sıvının aynı kaldırmayı sağlaması için daha az hacmin yerini değiştirmesi yeterlidir. Batan hacim azalır. Resmî cevap A.",
  ],
};

function floatingSketch(density: number, solution = false): SourceQuestionFigureSpec {
  const surface = 83;
  const height = 61;
  const fraction = solution ? sourceBuoyancyState(density, "floating").displacedLitres : 0.44;
  const blockBottom = surface + height * fraction;
  const blockTop = blockBottom - height;
  return {
    kind: "geometry",
    title: solution ? "Yoğun sıvıda denge" : "Başlangıçta serbest yüzen blok",
    caption: solution ? undefined : "Çizim ölçekli değildir.",
    alt: solution
      ? "Aynı blok daha yoğun sıvıda kısmen batık. Verilen ölçülerle sıvı çizgisi bloğun yarısından geçer."
      : "Yatay zemindeki açık kapta, su çizgisini kısmen aşan bir blok var. Blok ipe bağlı değil ve kaba değmiyor.",
    viewBox: [0, 0, 262, 174],
    segments: [
      { from: [65, 37], to: [65, 144] }, { from: [65, 144], to: [197, 144] }, { from: [197, 144], to: [197, 37] },
      { from: [45, 144], to: [217, 144] },
      { from: [65, surface], to: [106, surface], emphasis: true },
      { from: [106, surface], to: [156, surface], dashed: true },
      { from: [156, surface], to: [197, surface], emphasis: true },
      { from: [106, blockTop], to: [156, blockTop] }, { from: [156, blockTop], to: [156, blockBottom] },
      { from: [156, blockBottom], to: [106, blockBottom] }, { from: [106, blockBottom], to: [106, blockTop] },
    ],
    labels: [
      { at: [131, blockTop + 17], text: "Blok", anchor: "middle" },
      { at: [131, 132], text: solution ? "Yoğun sıvı" : "Su", anchor: "middle" },
    ],
  };
}

export const buoyancy2020TeachingCase: ExamTeachingCase = {
  prompt: "Aynı 0,55 kg kütleli ve 1 L hacimli blok, önce özkütlesi 1.000 kg/m³ olan suda ve sonra 1.100 kg/m³ olan bir sıvıda serbest yüzüyor. İki durumda batan hacmi ve kaldırma kuvvetini karşılaştır. Ek pratikte g = 10 m/s² al.",
  steps: [
    "Blok kaba değmiyor ve ipe bağlı değil. Düşeyde yukarı kaldırma ile aşağı ağırlık eşit. Fk = G = 5,5 N her iki durumda da geçerli.",
    "Kaldırma kuvveti aynı kaldığı için ρs ile batan hacmin çarpımı aynı olmalı. Yoğunluk büyüdüğünde gerekli batan hacim küçülür.",
    "Batan hacim suda 0,55 L, daha yoğun sıvıda 0,50 L. İki durumda yer değiştiren sıvının ağırlığı 5,5 N.",
  ],
  answer: "Batan hacim azalır. Kaldırma kuvveti 5,5 N olarak kalır.",
  pitfall: "Yoğunluğu artırırken batan hacmi sabit tutma. Bu, konumu sabitlenen tam batık cisme uyan ayrı bir koşuldur.",
  illustrations: {
    figures: [floatingSketch(1000)],
    steps: [
      { kind: "math", title: "Düşey denge", alt: "Kaldırma kuvveti, ağırlık ve 5,5 newton birbirine eşit.", expression: { kind: "text", text: "Fk = G = 5,5 N" } },
      { kind: "math", title: "Aynı sıvı kütlesini yer değiştir", alt: "İlk yoğunluk ile ilk batan hacmin çarpımı, son yoğunluk ile son batan hacmin çarpımına eşittir.", expression: { kind: "text", text: "ρ₁ × V₁ = ρ₂ × V₂" } },
      floatingSketch(1100, true),
    ],
  },
};
