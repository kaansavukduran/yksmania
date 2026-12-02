import type { GuideSection, WorkedExample } from "./guides/types";

export const tetraMeetingTitle = "Dörtyüzlüde iki yolu karşılaştır";
export const tetraMeetingExampleTitle = "Karşılaşan yol çiftlerini say";
export const fromA = ["B", "C", "D"] as const;
export const fromB = ["A", "C", "D"] as const;
type TargetFromA = (typeof fromA)[number];
type TargetFromB = (typeof fromB)[number];
export type Vertex = TargetFromA | TargetFromB;

export function tetraMeeting(a: TargetFromA, b: TargetFromB) {
  if (a === "B" && b === "A") return "Aynı ayrıt";
  if (a === b) return "Ortak hedef";
  return "Ayrı yollar";
}

export const tetraMeetingTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["A’dan hedef", ...fromB.map((target) => `B’den ${target}`)],
  rows: fromA.map((a) => [a, ...fromB.map((b) => tetraMeeting(a, b))]),
};
const totalPairs = fromA.length * fromB.length;
const meetingPairs = fromA.flatMap((a) => fromB.map((b) => tetraMeeting(a, b))).filter((type) => type !== "Ayrı yollar").length;

export const tetraMeetingExample: WorkedExample = {
  title: tetraMeetingExampleTitle,
  prompt: "Dörtyüzlünün A ve B köşelerindeki iki robot aynı anda çıkıyor. Her robot üç ayrıtından birini, eş olasılıkla ve diğerinden bağımsız seçiyor. Seçilen ayrıtın sonuna varınca bekliyor. İki robotun aynı ayrıt üzerinde veya aynı hedef köşede karşılaşma olasılığı nedir?",
  strategy: "Bir robotun seçimini sabitle ve ötekinin üç seçimini karşılaştır. Sonra karşılaşan çiftleri say.",
  steps: [
    { label: "Dokuz eş olası çift yaz", explanation: "A’dan üç hedef, B’den üç hedef var. Seçimler bağımsız olduğundan 3 × 3 = 9 çift eş olasıdır.", figureTitle: tetraMeetingTitle },
    { label: "İki karşılaşma yolunu ayır", explanation: "A → B ve B → A seçilince aynı ayrıt üzerinde buluşurlar. İkisinin ortak hedefi C veya D olursa hedef köşede buluşurlar." },
    { label: "Uygun çiftleri toplam çiftlere böl", explanation: "Bir ortak ayrıt ve iki ortak hedef, üç farklı yol çifti yapar.",
      expression: `${meetingPairs}/${totalPairs} = 1/3` },
  ],
  answer: "1/3.",
  check: "Tablodaki dokuz çiftin üçünün karşılaşma, altısının ayrı yol olduğunu say. 3/9 + 6/9 = 1 olur.",
  pitfall: "Yalnız aynı ayrıtı seçtiklerinde karşılaşacaklarını sanma. Aynı hedef köşe de karşılaşma sağlar.",
};
