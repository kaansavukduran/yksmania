import type { WorkedExample } from "./guides/types";
import { pascalRows035 } from "./signedBinomialSource035Model";

export const staircasePathsTitle = "Basamakta birleşen yolları topla";
export const staircasePathsExampleTitle = "Dört adımda beş iniş yeri";
export const branchingOrderTitle = "Okların belirlemediği sırayı ayır";
export const branchingOrderExampleTitle = "İki etiketin yeri değişse de toplamı bul";

export function staircaseCounts(moves: number) {
  const rows = pascalRows035(moves);
  return { rows, total: rows[moves].reduce((sum, ways) => sum + ways, 0n) };
}

const leftOrder = ["P", "Q", "R", "S", "T", "U", "V"] as const;
const rightOrder = ["P", "Q", "R", "T", "S", "U", "V"] as const;
export type OrderNode = typeof leftOrder[number];
export const orderEdges: readonly (readonly [OrderNode, OrderNode])[] = [
  ["P", "Q"], ["Q", "R"], ["R", "S"], ["R", "T"], ["S", "U"], ["T", "U"], ["U", "V"],
];

export function orderRanks(rightFirst: boolean) {
  const ordered = rightFirst ? rightOrder : leftOrder;
  return new Map<OrderNode, number>(ordered.map((node, index) => [node, index + 1]));
}

export const staircasePathsExample: WorkedExample = {
  title: staircasePathsExampleTitle,
  prompt: "Bir robot dört kez bir alt sıraya iniş yapıyor. Her adımda sol veya sağ komşu geçerli. Varış yerlerini ayırarak dört adımlı kaç yol olduğunu bul.",
  strategy: "Aynı varış yerine giden farklı yolları birleştirirken sayıları topla.",
  steps: [
    { label: "Başlangıcı say", explanation: "Robotun başlangıç konumuna gelmiş bir boş yol vardır. İlk iniş iki komşuya birer yol verir." },
    { label: "Aynı varışları birleştir", explanation: "Dördüncü sıranın varışlarına soldan sağa 1, 4, 6, 4 ve 1 farklı yol gelir.", figureTitle: staircasePathsTitle },
    { label: "Bütün yolları say", explanation: "1 + 4 + 6 + 4 + 1 = 16. Aynı yere inen yollar hareket dizileri farklıysa ayrı sayılır." },
  ],
  answer: "Beş varış yerine toplam 16 farklı yol.",
  check: "Dört bağımsız ikili seçim 2 · 2 · 2 · 2 = 16 yol verir.",
  pitfall: "Varış yeri sayısını yol sayısı sanma. Bir varış noktasına birden fazla sıra ile ulaşılabilir.",
};

export const branchingOrderExample: WorkedExample = {
  title: branchingOrderExampleTitle,
  prompt: "P, Q, R, S, T, U ve V’ye 1–7 rakamları birer kez verilecek. P < Q < R, R < S < U, R < T < U ve U < V. Q + S + T kaç olur?",
  strategy: "Dalı önce zorunlu kısımlara ayır. Birbirine göre sırası verilmemiş etiketler için iki olasılığı dene.",
  steps: [
    { label: "Zorunlu uçları yerleştir", explanation: "P, Q ve R en küçük üç sayıyı sırayla alır. U ve V en büyük iki sayıyı sırayla alır." },
    { label: "Ortadaki çifti değiştir", explanation: "S ve T, 4 ve 5’i alır. Hangisinin 4 olduğunu eşitsizlikler belirlemez.", figureTitle: branchingOrderTitle },
    { label: "Değişmeyen toplamı bul", explanation: "Q = 2. S + T her durumda 9. Aranan toplam 11." },
  ],
  answer: "11.",
  check: "S ve T’yi yer değiştir. İkisi de R’den büyük, U’dan küçük kalır ve toplam değişmez.",
  pitfall: "Bir karşılaştırmanın eksik olması aranan toplamı da belirsiz yapmaz.",
};
