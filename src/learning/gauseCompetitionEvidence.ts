import type { GuideSection } from "./guides/types";

export const gauseCompetitionTitle = "Gause’un iki kültüründe aynı günü karşılaştır";

type Observation = readonly [
  day: number,
  aureliaAlone: number,
  caudatumAlone: number,
  aureliaMixed: number,
  caudatumMixed: number,
];

// Gause, The Struggle for Existence (1934), Appendix I, Table 3, printed pp. 143–144.
// Published means for a 0.5 cm³ sample. Day 1 is blank in the original table.
export const gauseObservations: readonly Observation[] = [
  [0, 2, 2, 2, 2],
  [2, 14, 10, 10, 10],
  [3, 34, 10, 21, 11],
  [4, 56, 11, 58, 29],
  [5, 94, 21, 92, 50],
  [6, 189, 56, 202, 88],
  [7, 266, 104, 163, 102],
  [8, 330, 137, 221, 124],
  [9, 416, 165, 293, 93],
  [10, 507, 194, 236, 80],
  [11, 580, 217, 303, 66],
  [12, 610, 199, 302, 83],
  [13, 513, 201, 340, 55],
  [14, 593, 182, 387, 67],
  [15, 557, 192, 335, 52],
  [16, 560, 179, 363, 55],
  [17, 522, 190, 323, 40],
  [18, 565, 206, 358, 48],
  [19, 517, 209, 308, 47],
  [20, 500, 196, 350, 50],
  [21, 585, 195, 330, 40],
  [22, 500, 234, 350, 20],
  [23, 495, 210, 350, 20],
  [24, 525, 210, 330, 35],
  [25, 510, 180, 350, 20],
];

const comparison: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: ["Gün", "P. aurelia tek", "P. caudatum tek", "P. aurelia karışık", "P. caudatum karışık"],
  rows: gauseObservations.filter(([day]) => [0, 8, 12, 20, 25].includes(day)).map(row => row.map(String)),
};

export const gauseCompetitionSupplements = [
  {
    title: gauseCompetitionTitle,
    figureTitle: gauseCompetitionTitle,
    appendSection: true as const,
    table: comparison,
    paragraphs: [
      "P. aurelia ve P. caudatum iki protisttir. Gause iki türü ayrı kültürlerde ve aynı karışık kültürde yetiştirip aynı günleri karşılaştırdı. Grafik, özgün tablodaki 0,5 cm³ örnek başına ortalama birey sayısını gösterir. Çizgiler ölçüm noktalarını birleştirir.",
      "Önce ayrı ve karışık kültürleri seç. Son adımda yalnız P. caudatum’u iki koşulda karşılaştır. 25. gün ortalama sayı ayrı kültürde 180, karışık kültürde 20 bireydi. Karışık kültürde ilk artışı izleyen gerileme görülür. Bu ölçüm serisi 25. günde sıfır göstermediğinden yok oluş sonucuna tek başına yetmez.",
    ],
    summary: "Aynı türü iki koşulda, aynı günü ve aynı örnek hacmini kullanarak karşılaştır.",
  },
  {
    title: "Kaynak paylaşımı rekabeti nasıl değiştirir?",
    appendSection: true as const,
    paragraphs: [
      "Türler aynı habitatta farklı besin boyları, beslenme saatleri veya mikrohabitatlar kullanabilir. Ortak sınırlı kaynağa gelen talep bu sayede azalabilir. Bu değişim kaynak paylaşımıdır. Bir türün yerel olarak kaybolması veya bireylerinin göç etmesi ayrı sonuçlardır.",
      "İki tür bir aradayken ortalama vücut boylarının, ayrı yaşadıkları koşullara göre daha farklı olması karakter ayrışmasına aday bir örnektir. Kalıtsal farkı, çevreye bağlı değişimden ve başka coğrafi farklardan ayırmak için ek karşılaştırmalar gerekir.",
    ],
    summary: "Niş örtüşmesini kaynak verisiyle, karakter farkını uygun karşılaştırmayla incele.",
  },
];
