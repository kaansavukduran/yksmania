import type { WorkedExample } from "./guides/types";

export const printSelectionTitle = "Baskı şeridinde aynı seçimi bul";
export const printBinomialTitle = "Dört kalıptan binom katsayısını çıkar";
export const blocks = [1, 2, 3, 4] as const;
export type Block = typeof blocks[number];
export const initialBlocks: readonly Block[] = [1, 3];

export function toggleBlock(order: readonly Block[], block: Block): readonly Block[] {
  return order.includes(block) ? order.filter(value => value !== block) : [...order, block];
}

const subsets = Array.from({ length: 2 ** blocks.length }, (_, mask) =>
  blocks.filter((_, i) => (mask & 2 ** i) !== 0));
export const pascalRow = blocks.reduce<number[]>((row) => [1, ...row.slice(1).map((n, i) => n + row[i]), 1], [1]);

export function readPrint(order: readonly Block[]) {
  const selected = blocks.filter(block => order.includes(block));
  const k = selected.length;
  const ways = subsets.filter(group => group.length === k);
  const rowTerm = ["1", "x", "x²", "x³", "x⁴"][k];
  const coefficient = ways.length;
  const term = k === 0 ? "1" : (coefficient === 1 ? "" : coefficient) + rowTerm;
  return { selected, k, ways, rowTerm, coefficient, term };
}

const selectionExample: WorkedExample = {
  title: "Aynı desen iki kez sayılınca",
  prompt: "Dört numaralı kalıptan iki farklı kalıp seçiliyor. 3 ve 1 numaralı kalıplara bu sırayla basınca, önce 1 sonra 3 ile elde edilenden farklı bir desen çıkar mı? Kaç desen var?",
  strategy: "Her kalıbın kendi kâğıt hücresi var. Son şeritte dolu hücreleri karşılaştır.",
  steps: [
    { label: "Konumları sabitle", expression: "{3, 1} = {1, 3}", explanation: "İki baskıda da birinci ve üçüncü hücreler dolar." },
    { label: "Sıralı basışları say", expression: "4 × 3 = 12", explanation: "İlk basılan kalıp için dört, ikinci için kalan üç seçenek var." },
    { label: "Çift sayımı ayır", expression: "12 ÷ 2 = 6", explanation: "Her iki kalıplı desenin iki farklı basış sırası var. Sıraları bir araya getirince altı desen kalır." },
  ],
  answer: "Aynı desen çıkar. Toplam altı farklı ikili desen var.",
  check: "Çiftleri listele: 12, 13, 14, 23, 24, 34. Burada 13, 1 ve 3 numaralı kalıpların çifti.",
  pitfall: "Kararı verirken izlenen sırayı son üründe de korunuyormuş gibi saymak.",
};
const binomialExample: WorkedExample = {
  title: "Üç yapraklı baskının terimi",
  prompt: "(1 + x)⁴ açılımında x³ teriminin katsayısı kaçtır?",
  strategy: "Dört çarpanı birer baskı hücresi say. Yapraklı hücre x, boş hücre 1 verir.",
  steps: [
    { label: "Bir ürünü kur", expression: "x · 1 · x · x = x³", explanation: "Seçilen üç çarpan x verir, geriye kalan bir çarpan 1 verir." },
    { label: "Boş hücreyi seç", expression: "C(4, 1) = 4", explanation: "Boş kalan konum 1, 2, 3 ya da 4 olabilir. Bunlar dört farklı çarpım seçimidir." },
    { label: "Benzer terimleri topla", expression: "x³ + x³ + x³ + x³ = 4x³", explanation: "Konumları farklı dört seçim, çarpma sonunda aynı üsse gelir." },
  ],
  answer: "x³ teriminin katsayısı 4’tür.",
  check: "Pascal satırını sabit terimden başlayarak oku: 1, 4, 6, 4, 1. x³, dördüncü girdiyi kullanır.",
  pitfall: "Üs olan 3 ile katsayı olan 4’ü birbirine karıştırmak.",
};

export const printSelectionSupplement = {
  title: printSelectionTitle, figureTitle: printSelectionTitle, appendSection: true as const,
  paragraphs: ["Dört tahta kalıbın her biri kâğıt üzerinde sabit bir yere yaprak basıyor. İki konum seçip basış sırasını tersine çevir. Son desende dolu hücreleri karşılaştır.",
    "Bir seçim, seçilen konumların kümesidir. İki kalıp seçildiğinde 1 ve 3’ü basmakla 3 ve 1’i basmak aynı deseni verir. Hiçbir kalıba basmazsan bir tane boş desen vardır."],
  summary: "Dört konumdan ikisini seçerken 4 × 3 sıralı basış vardır. Her son desen iki farklı sırayla basılır. C(4, 2) = 6.",
  examples: [selectionExample],
};
export const printBinomialSupplement = {
  title: printBinomialTitle, figureTitle: printBinomialTitle, appendSection: true as const,
  paragraphs: ["Dört hücre (1 + x)⁴ içindeki dört çarpana karşılık geliyor. Hücre boşsa o çarpandan 1, yaprak taşıyorsa x seçilir. Tek baskı bu dört seçimin çarpımıdır.",
    "Aynı sayıda yaprak taşıyan farklı desenlerin her biri aynı üssü verir. O desenleri say ve benzer terimleri topla. Pascal üçgeninin dördüncü kuvvete ait satırındaki sayıları böyle elde edersin."],
  summary: "Üç yapraklı seçimler dört farklı konum düzeni verir. Her birinin çarpımı x³ olduğundan açılımdaki terim 4x³ olur.",
  examples: [binomialExample],
};
