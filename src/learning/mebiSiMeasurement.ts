import type { GuideSection, WorkedExample } from "./guides/types";

export const siReadingTitle = "SI büyüklüğü, birimi ve ölçüm aracı";
export const siDerivedTitle = "Türetilmiş büyüklüklerin birimlerini karşılaştır";
export const siForceSolutionTitle = "Kuvvet birimi hangi temel birimlerden oluşur?";

export const siQuantities = [
  { quantity: "Kütle", symbol: "m", unit: "kilogram", unitSymbol: "kg", instrument: "terazi", observation: "Terazinin gösterdiği kütleyi kilogramla yaz. Newton kuvvet birimidir." },
  { quantity: "Işık şiddeti", symbol: "Iᵥ", unit: "kandela", unitSymbol: "cd", instrument: "fotometre", observation: "Lambanın belirli bir doğrultudaki ışık şiddetini karşılaştırır. Yüzeydeki aydınlanma ayrı bir niceliktir." },
  { quantity: "Termodinamik sıcaklık", symbol: "T", unit: "kelvin", unitSymbol: "K", instrument: "termometre", observation: "Sıcaklığın SI temel birimi kelvin. Sembolü K, başında derece işareti yok." },
  { quantity: "Elektrik akımı şiddeti", symbol: "I", unit: "amper", unitSymbol: "A", instrument: "ampermetre", observation: "Akımın sayısal değeri amperle verilir. Ampermetre devredeki ölçüm aracıdır." },
  { quantity: "Madde miktarı", symbol: "n", unit: "mol", unitSymbol: "mol", instrument: "Bilinen molar kütleyle hesaplanabilir", observation: "Örneğin saf suyun kütlesini molar kütlesine bölerek mol cinsinden madde miktarını bulabilirsin." },
  { quantity: "Uzunluk", symbol: "l", unit: "metre", unitSymbol: "m", instrument: "cetvel", observation: "Ölçümün sonunda yazılan m metre birimidir. Bir bağıntının içinde m kütle sembolü de olabilir." },
  { quantity: "Zaman", symbol: "t", unit: "saniye", unitSymbol: "s", instrument: "kronometre", observation: "Kronometre araç, saniye birim, geçen süre ölçülen büyüklüktür." },
];

export const siReadingSection: GuideSection = {
  title: siReadingTitle,
  figureTitle: siReadingTitle,
  paragraphs: [
    "Ölçüm yaparken üç soruyu ayır. Hangi büyüklüğü ölçüyorsun? Ölçümde hangi birimi kullanıyorsun? Okumayı hangi araçla yaptın? Örneğin saniye araç değil zaman birimidir.",
    "Aynı harf bağlama göre farklı bir görev üstlenebilir. Formüldeki m kütlenin sembolü olabilir; 2 m yazısında m sayının metre cinsinden verildiğini gösterir. Tabloda nicelik sembolü ile birim sembolünün ayrı sütunlara yazılmasının nedeni bu farktır.",
  ],
  table: {
    layout: "table",
    rowHeaders: true,
    headers: ["Büyüklük", "Nicelik sembolü", "SI birimi", "Birim sembolü", "Araç veya yöntem örneği"],
    rows: siQuantities.map(q => [q.quantity, q.symbol, q.unit, q.unitSymbol, q.instrument]),
  },
};

export const siDerivedRows = [
  ["Kuvvet", "F", "newton", "N = kg·m/s²"],
  ["Hız", "v", "metre/saniye", "m/s"],
  ["Enerji", "E", "joule", "J = kg·m²/s²"],
  ["Alan", "A", "metrekare", "m²"],
  ["Hacim", "V", "metreküp", "m³"],
];

export const siDerivedSection: GuideSection = {
  title: siDerivedTitle,
  paragraphs: [
    "Bazı birimler birden fazla temel birimin çarpımı ya da bölümüyle yazılabilir. Newton, kilogram ile metre/saniye karenin çarpımıdır. Aynı şekilde enerji için küçük j yerine büyük J yazılır.",
    "Bir niceliğin doğrudan ekrandan okunabilmesi, onu temel büyüklüğe dönüştürmez. Bir kuvvetölçer doğrudan newton gösterebilir. Kuvvet hâlâ kütle ile ivmeden türetilen bir büyüklüktür.",
  ],
  table: {
    layout: "table",
    rowHeaders: true,
    headers: ["Büyüklük", "Nicelik sembolü", "SI birimi", "Birim ve açılımı"],
    rows: siDerivedRows,
  },
};

export const siForceExample: WorkedExample = {
  title: "Kuvvetölçerdeki newtonu aç",
  prompt: "Kütlesi 2 kg olan bir cisme 3 m/s² ivme kazandıran bileşke kuvvet kaç newtondur? Aygıt kuvveti N ile gösterirse bu, temel büyüklük olduğu anlamına gelir mi?",
  strategy: "F = m·a bağıntısında hem sayıları hem birimleri ayrı çarp.",
  steps: [
    { label: "Sayıları çarp", expression: "2 × 3 = 6", explanation: "Kütle ile ivmenin büyüklüğünü çarptığımızda kuvvetin büyüklüğünü buluruz." },
    { label: "Birimleri birleştir", expression: "kg × m/s² = N", explanation: "Newton üç temel birimden kurulur. Kuvvet ölçülse de türetilmiş büyüklük olarak kalır.", figureTitle: siForceSolutionTitle },
  ],
  answer: "6 N. Kuvvet türetilmiş bir büyüklüktür.",
  check: "Kütle kg, ivme m/s² olduğundan çarpım kg·m/s² olur. Bu 1 N’nin birim açılımıdır.",
  pitfall: "Bir niceliği ölçen aygıt var diye o niceliği temel büyüklük saymak.",
};
