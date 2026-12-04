import type { GuideSection, WorkedExample } from "./guides/types";

export const vectorRelationsTitle = "Okların yeri, yönü ve büyüklüğü";
export const vectorResultantTitle = "Aynı doğrultuda bileşke vektör";
export const vectorResultantSolutionTitle = "Zıt yönlü 3 N ve 5 N kuvveti topla";

type Point = readonly [number, number];
export const sourceVectorArrows = {
  a: { from: [1, 3], to: [2, 3], tone: "warn" },
  b: { from: [2, 2], to: [3, 2], tone: "b" },
  c: { from: [4, 3], to: [4, 2], tone: "c" },
  d: { from: [2, 1], to: [0, 1], tone: "a" },
  e: { from: [3, 0], to: [2, 0], tone: "warn" },
} as const satisfies Record<string, { from: Point; to: Point; tone: string }>;

export const vectorRelations = [
  { other: "b", label: "Aynı yön ve büyüklük", equation: "a⃗ = b⃗", explanation: "İki ok da bir birim sağa bakar. Başlangıç noktaları farklı olsa da bu serbest vektörler eşittir." },
  { other: "e", label: "Zıt yön", equation: "a⃗ = −e⃗", explanation: "İki okun boyu bir birim. Biri sağa, diğeri sola bakar." },
  { other: "c", label: "Eşit büyüklük, farklı yön", equation: "|a⃗| = |c⃗|, a⃗ ≠ c⃗", explanation: "İki ok birer birim uzunluğunda. Biri sağa, öteki aşağı baktığı için vektörler eşit değildir." },
  { other: "d", label: "Ters yönde iki kat", equation: "d⃗ = −2a⃗", explanation: "d oku iki birim sola bakar. Eksi işareti yönü, 2 katsayısı uzunluğu değiştirir." },
] as const;

export const vectorSumCases = [
  { label: "Aynı yön", a: 3, b: 5 },
  { label: "Zıt yön", a: 3, b: -5 },
  { label: "Tam denge", a: 3, b: -3 },
];

export const vectorRelationsSection: GuideSection = {
  title: vectorRelationsTitle,
  figureTitle: vectorRelationsTitle,
  paragraphs: [
    "Serbest vektörleri karşılaştırmak için okun hangi doğrultuda ve yönde kaç kare gittiğine bak. Bir oku paralel kaydırmak bileşenlerini değiştirmez. Sağ ve sol aynı doğrultuda iki farklı yöndür. Aşağı bakan ok ise farklı bir doğrultudadır.",
    "Kuvvetin bir cismi döndürüp döndürmediğini incelerken uygulama noktası da önemlidir. Bu örnek ağdaki okları serbest vektör olarak karşılaştırır. Gerçek kuvvetin her yere taşınabileceğini varsaymaz.",
  ],
};

export const vectorResultantSection: GuideSection = {
  title: vectorResultantTitle,
  figureTitle: vectorResultantTitle,
  paragraphs: [
    "Bileşke, birlikte etki eden vektörlerin toplamıdır. Aynı doğrultuda bir yönü artı seç. Sağa 3 ve sağa 5 için toplam +8 birimdir. Sağa 3 ve sola 5 için toplam −2 birim, yani 2 birim soladır.",
    "Sonuç sıfırsa bileşke okunun yönü yoktur. Sıfır bileşke kuvvet bir cismin durduğunu tek başına göstermez. Cisim sabit hızla hareket ediyor da olabilir.",
  ],
};

export const vectorResultantExample: WorkedExample = {
  title: "Zıt yönlü kuvvetlerden hangi taraf ağır basar?",
  prompt: "Bir cisme sağa 3 N ve sola 5 N kuvvet uygulanıyor. Sağı pozitif seçersen bileşkenin büyüklüğü ve yönü nedir?",
  strategy: "Büyüklükleri tek başına toplama. Her kuvveti seçtiğin eksendeki işaretiyle yaz.",
  steps: [
    { label: "İşaretleri yerleştir", expression: "+3 N ve −5 N", explanation: "Sağ artı, sol eksi. Okların uzunluğu büyüklüğü temsil eder." },
    { label: "Topla", expression: "+3 N + (−5 N) = −2 N", explanation: "Sonucun eksisi sola yönü gösterir. Büyüklük 2 N’dir.", figureTitle: vectorResultantSolutionTitle },
  ],
  answer: "Bileşke 2 N sola yönelir.",
  check: "Sola çeken ok daha uzundur. Bileşke de sola gider, büyüklüğü iki kuvvet boyunun farkıdır.",
  pitfall: "−2 N’yi negatif büyüklük diye okumak. Eksi işareti bu eksende yönü belirtir.",
};
