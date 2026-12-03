import type { GuideSection, WorkedExample } from "./guides/types";

export const productGridTitle = "Birleşimden ortak sütunları ayır ve noktaları say";
export const productSetA = [1,3,5,7];
export const productSetB = [3,5,7,9,11];
export const productUnion = [...new Set([...productSetA,...productSetB])].sort((a,b) => a-b);
export const productIntersection = productSetA.filter(value => productSetB.includes(value));
export const productRowChoices = [[2,6], [2,6,10], [2,4,6,10]];

export function productGrid(rows: readonly number[], commonOnly: boolean) {
  const columns = commonOnly ? productIntersection : productUnion;
  return Object.freeze(columns.flatMap(x => rows.map(y => ({ x,y }))));
}

export const productSetTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["İlk bileşenin yeri", "Üyeler", "Sütun sayısı"],
  rows: [
    ["A",productSetA.join(", "),String(productSetA.length)],
    ["B",productSetB.join(", "),String(productSetB.length)],
    ["Birleşim",productUnion.join(", "),String(productUnion.length)],
    ["Kesişim",productIntersection.join(", "),String(productIntersection.length)],
  ],
};

export const productGridExample: WorkedExample = {
  title: "Aynı koordinat ızgarasında iki çarpımın nokta sayısı",
  prompt: "A = {1, 3, 5, 7}, B = {3, 5, 7, 9, 11} ve C = {2, 6, 10}. Önce (A ∪ B) × C, sonra (A ∩ B) × C çiziliyor. İkinci çizimde kaç nokta kalır?",
  strategy: "İlk küme sütunları, ikinci küme satırları belirler. Her dolu sütunda, C’nin her elemanına karşılık gelen bir nokta vardır.",
  steps: [
    { label: "Birleşimde sütunları bir kez say", explanation: "Her iki kümedeki ortak elemanlar çift sayılmaz. İlk çizimde 1, 3, 5, 7, 9 ve 11 olmak üzere altı sütun var.", expression: "4 + 5 − 3 = 6", figureTitle: productGridTitle },
    { label: "Ortak sütunları ayır", explanation: "Hem A hem B içinde 3, 5 ve 7 var. Yalnız bu üç sütun kalır." },
    { label: "Sütunları satırlarla eşleştir", explanation: "C, 2, 6 ve 10 satırlarını verir. Her ortak sütunda üç nokta var.", expression: "3 × 3 = 9" },
  ],
  answer: "9 nokta kalır.",
  check: "Birleşimin 18 noktasından A’ya ya da B’ye özel üç sütunun 9 noktası çıkar. 18 − 9 = 9.",
  pitfall: "Listeyi birleşimden kesişime değiştirirken C’nin satırlarına dokunma. Sütunda görünen bir sayıyı satırdaki sayıyla karıştırma.",
};
