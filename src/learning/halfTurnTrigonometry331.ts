import type { GuideSection, WorkedExample } from "./guides/types";

export const halfTurnTrigonometryTitle = "Birim çemberde 0° ile 180° arasını oku";

const compareReflectedAngles: WorkedExample = {
  title: "30° ve 150° aynı yükseklikte",
  prompt: "Birim çemberde 30° ve 150° noktalarını karşılaştır. Sinüsleri eşit mi? Tanjantlarının işaretleri nasıl değişir?",
  strategy: "Pozitif x ekseninden açıyı ölç. Birim çemberde x koordinatını kosinüs, y koordinatını sinüs olarak oku.",
  steps: [
    { label: "30° noktasını bul", explanation: "Özel dik üçgenin hipotenüsü 1’dir. Yatay kenar √3/2, düşey kenar 1/2 olur.", expression: "P₃₀ = (√3/2; 1/2)" },
    { label: "150° noktasının konumunu karşılaştır", explanation: "150° = 180° − 30°. Nokta y ekseninin öbür yanında aynı yüksekliktedir.", expression: "P₁₅₀ = (−√3/2; 1/2)", figureTitle: halfTurnTrigonometryTitle },
    { label: "Payı ve paydayı ayrı oku", explanation: "Tanjant y/x’tir. Yatay koordinatın işareti değişirken düşey koordinat sabit kalır.", expression: "tan 30° = 1/√3 ve tan 150° = −1/√3." },
  ],
  answer: "Sinüsler eşit, tanjantlar zıt işaretli.",
  check: "Çizimi önce 30°, sonra 150° yap. Düşey izdüşüm aynı uzunlukta kalır ve yatay izdüşüm y ekseninin öbür yanına geçer.",
  pitfall: "Geniş açıyı doğrudan bir dik üçgenin iç açısı sayıp yatay koordinatın işaretini kaybetmek.",
};

const axisTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Açı", "cos θ", "sin θ", "tan θ", "cot θ"],
  rows: [
    ["0°", "1", "0", "0", "Tanımsız"],
    ["90°", "0", "1", "Tanımsız", "0"],
    ["180°", "−1", "0", "0", "Tanımsız"],
  ],
};

export const halfTurnTrigonometrySupplement = {
  title: halfTurnTrigonometryTitle,
  figureTitle: halfTurnTrigonometryTitle,
  appendSection: true as const,
  paragraphs: [
    "Merkezi O(0; 0) ve yarıçapı 1 olan çembere birim çember denir. Açıyı pozitif x ekseninden saat yönünün tersine ölç. Işın çembere P’de ulaşır. P’nin x koordinatı cos θ, y koordinatı sin θ’dır. Dar açıda bu koordinatlar hipotenüsü 1 olan dik üçgenin komşu ve karşı kenarlarıyla aynı değerdir.",
    "90° ile 180° arasında P sol üst bölgededir. Sinüs pozitif, kosinüs negatiftir. tan θ = sin θ / cos θ için cos θ, cot θ = cos θ / sin θ için sin θ sıfırdan farklı olmalıdır. 90°’de tanjant, 0° ve 180°’de kotanjant tanımsızdır. Tablonun bu hücrelerinde paydaları sıfır yapan koordinatı bul.",
    "Trigonometrik tablolar açı ile sayısal değer arasındaki bağı hesaplamaya yarıyordu. Ebu’l Vefa sinüs tablosu hesaplamak için bir yöntem geliştirdi. Gıyaseddin Cemşid el-Kâşî astronomi çalışmasında derecelere göre sinüs değerleri ve dakikalara göre düzeltme farkları verdi.",
  ],
  summary: "Birim çemberde P=(cos θ; sin θ). 90°–180° arasında x negatif, y pozitiftir. Tanjant y/x, kotanjant x/y. Payda sıfır olduğunda ilgili oran tanımsızdır.",
  table: axisTable,
  examples: [compareReflectedAngles],
};
