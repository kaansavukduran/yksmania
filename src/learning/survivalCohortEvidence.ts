import type { GuideSection } from "./guides/types";

export const exponentialComparisonTitle = "Üstel büyümede kişi başına hız ile toplam hız farklıdır";
export const survivalCohortTitle = "Logaritmik ölçekte üç hayatta kalma eğrisi";
export const survivalAges = Array.from({ length: 11 }, (_, age) => age);
export const survivalTypes = [
  { label: "Tip I", counts: [1000, 998, 993, 982, 951, 903, 814, 650, 400, 150, 20] },
  { label: "Tip II", counts: survivalAges.map(age => 1000 * 0.6 ** age) },
  { label: "Tip III", counts: [1000, 145, 65, 41, 31, 24, 20, 17, 15, 14, 13] },
] as const;

export const logSurvivalFraction = (remaining: number) => Math.log10(remaining) / 3;
export const displaySurvival = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 1 });

const table: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: ["Göreli yaş adımı", ...survivalTypes.map(type => type.label)],
  rows: survivalAges.map(age => [String(age), ...survivalTypes.map(type => displaySurvival.format(type.counts[age]))]),
};

export const survivalCohortSupplement = {
  title: survivalCohortTitle,
  figureTitle: survivalCohortTitle,
  appendSection: true as const,
  table,
  paragraphs: ["Aynı anda başlayan 1.000 bireylik üç varsayımsal doğum grubunu izle. Yatay eksen göreli yaş adımıdır. Düşey eksende 1, 10, 100 ve 1.000 eşit aralıkla görünür. Her adım on katı gösterir. Logaritmik eksene sıfır yerleştirilmez.", "Tip I’de kayıplar ileri yaşta belirginleşir. Tip II modelinde her yaş aralığında kalanların aynı oranı hayatta kalır. Bu yüzden logaritmik eksende doğru parçasına benzer. Tip III’te büyük kayıp ilk yaşlarda görülür. Eğri tipi tür için genel bir eğilimdir. Ortam, dönem ve aynı türün farklı popülasyonları sonucu değiştirebilir.", "Hayatta kalanların sayısı bir doğum grubunu izler. J eğrisi ise popülasyonun zamanla büyüyen toplam birey sayısını gösterir. Birinci grafikte doğum grubuna yeni birey eklenmez."],
  summary: "Yaşa göre hayatta kalanları okurken önce ekseni tanı. Sabit kayıp oranı, sabit kayıp sayısı anlamına gelmez.",
};

export const survivalCohortSupplements = [
  { title: exponentialComparisonTitle, figureTitle: exponentialComparisonTitle, paragraphs: [] },
  survivalCohortSupplement,
];
