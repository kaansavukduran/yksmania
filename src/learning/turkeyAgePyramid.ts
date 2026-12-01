import type { WorkedExample } from "./guides/types";

export const turkeyAgePyramidTitle = "Türkiye’nin nüfus piramidini tablodan kur";
export const turkeyAgePyramidDate = "1 Ocak 2025";
export const turkeyAgePyramidUnit = 1_000_000;
export const turkeyAgePyramidLimit = 8;
export const populationNumber = new Intl.NumberFormat("tr-TR");

export const turkeyAgeGroups = [
  { age: "0–9", male: 5_881_123, female: 5_586_348 },
  { age: "10–19", male: 6_613_633, female: 6_273_991 },
  { age: "20–29", male: 6_571_678, female: 6_317_568 },
  { age: "30–39", male: 6_357_190, female: 6_231_978 },
  { age: "40–49", male: 6_261_551, female: 6_179_556 },
  { age: "50–59", male: 5_028_052, female: 5_016_894 },
  { age: "60–69", male: 3_680_928, female: 3_886_119 },
  { age: "70–79", male: 1_841_353, female: 2_280_733 },
  { age: "80–89", male: 542_054, female: 869_358 },
  { age: "90–99", male: 74_441, female: 162_764 },
  { age: "100+", male: 1_107, female: 6_525 },
] as const;

export const turkeyAgePyramidStages = [
  { label: "İlk yaş satırı", rows: 1 },
  { label: "İkinci yaş satırı", rows: 2 },
  { label: "Orta ve ileri yaşlar", rows: 7 },
  { label: "Tam piramit", rows: turkeyAgeGroups.length },
] as const;

const first = turkeyAgeGroups[0];
const second = turkeyAgeGroups[1];
const firstTotal = first.male + first.female;
const secondTotal = second.male + second.female;

export const turkeyAgePyramidExample: WorkedExample = {
  title: "0–9 ve 10–19 yaş satırlarını karşılaştır",
  prompt: `Türkiye’de ${turkeyAgePyramidDate} verilerinde 0–9 veya 10–19 yaş satırından hangisinde toplam kişi sayısı daha fazla?`,
  strategy: "İki satırın erkek ve kadın değerlerini aynı birimde ayrı ayrı topla.",
  steps: [
    { label: "İlk satırı çiz", explanation: `0–9 yaşta solda ${populationNumber.format(first.male)}, sağda ${populationNumber.format(first.female)} kişi var. Toplam ${populationNumber.format(firstTotal)} kişi.`, figureTitle: turkeyAgePyramidTitle },
    { label: "İkinci satırı ekle", explanation: `10–19 yaşta solda ${populationNumber.format(second.male)}, sağda ${populationNumber.format(second.female)} kişi var. Toplam ${populationNumber.format(secondTotal)} kişi.` },
  ],
  answer: `10–19 yaş satırında ${populationNumber.format(secondTotal - firstTotal)} kişi daha fazla var.`,
  check: "İkinci yaş satırını ekle ve iki taraftaki çubukların da ilk satırdan uzun olduğunu gör.",
  pitfall: "Erkek çubuğunun sola çizilmesini eksi kişi sayısı olarak okuma.",
};
