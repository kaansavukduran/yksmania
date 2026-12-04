import type { WorkedExample } from "./guides/types";

export const massBalanceTitle = "Terazi ve dinamometreyi Dünya ile Ay’da karşılaştır";
export const moonWeightTitle = "Ay’da 2 kg’lık cismin ağırlığı";

export const gravityEnvironments = [
  { name: "Dünya", acceleration: 9.8 },
  { name: "Ay", acceleration: 1.6 },
] as const;
export const comparisonMass = 2;
export const weightInNewtons = (mass: number, gravity: number) => mass * gravity;

const massUnits = [
  ["Ton", "t", "1.000 kg"],
  ["Kilogram", "kg", "1 kg"],
  ["Gram", "g", "0,001 kg"],
  ["Miligram", "mg", "0,000001 kg"],
];

const moonExample: WorkedExample = {
  title: "Aynı cismi Ay’da tekrar ölç",
  prompt: "Dünya’da eşit kollu terazide 2 kg gelen bir cisim Ay’a götürülüyor. Ay’da g = 1,6 m/s². Terazi neyi karşılaştırır? Dinamometre kaç N gösterir?",
  strategy: "Önce ölçülen niceliğin kütle mi kuvvet mi olduğuna karar ver. Sonra verilen g değerini hangi ölçümde kullanacağını bul.",
  steps: [
    { label: "Kütleyi karşılaştır", expression: "m = 2 kg", explanation: "İki kefe aynı yerel çekim alanında olduğundan 2 kg’lık karşı kütle dengeyi yine sağlar." },
    { label: "Ay’daki ağırlığı hesapla", expression: "G = 2 × 1,6 = 3,2 N", explanation: "Dinamometre asılı cismin dengedeki ağırlık kuvvetini newton cinsinden gösterir.", figureTitle: moonWeightTitle },
  ],
  answer: "Eşit kollu terazi 2 kg gösterir. Dinamometre 3,2 N gösterir.",
  check: "Aynı cisim için 3,2 N Dünya’daki yaklaşık 19,6 N’den küçüktür. Kütle değişmemiştir.",
  pitfall: "2 kg değerini Ay’da 1,6’ya bölmek veya 3,2 sayısını kilogramla yazmak.",
};

export const massBalanceSupplement = {
  title: massBalanceTitle,
  figureTitle: massBalanceTitle,
  paragraphs: [
    "Eşit kollu terazide bir kefeye cismi, diğerine bilinen kütleleri koy. Aynı yerde ve kollar eşit uzunluktayken denge, iki kefedeki kütlenin eşit olduğunu gösterir. Düzenek Dünya’dan Ay’a taşınırsa iki kefenin ağırlığı da azalır. Kütleler eşitse terazi dengede kalır.",
    "Dinamometre kuvveti ölçer. Cisim durgun asılıyken dinamometre, ağırlığın büyüklüğünü gösterir. Ağırlığın yönü yerel düşeyde aşağıya doğrudur. Kütle birimleri aşağıda kilogramla karşılaştırılır.",
  ],
  summary: "Eşit kollar ve aynı g ile 2 kg, Dünya’da da Ay’da da 2 kg ile dengelenir. Dinamometre Dünya’da yaklaşık 19,6 N, Ay’da 3,2 N okur.",
  appendSection: true as const,
  table: { layout: "table" as const, rowHeaders: true as const, headers: ["Birim", "Sembol", "Kilogram karşılığı"], rows: massUnits },
  examples: [moonExample],
};
