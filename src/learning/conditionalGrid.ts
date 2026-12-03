import type { WorkedExample } from "./guides/types";

export const conditionalGridTitle = "Koşul değişince örnek uzayın küçüldüğünü gör";
export const matchingGridTitle = "Uygun kapakları eş olasılıklı tabloda say";
export const drawNumbers = Array.from({ length: 8 }, (_, index) => index + 1);
export const conditionalPairs = drawNumbers.flatMap((first,index) => drawNumbers.slice(index+1).map(second => ({
  first, second, eligible: first % 3 === 0 || second % 3 === 0,
  desired: (first + second) % 3 === 0,
})));
export const adapterSizes = [1,2,3,4];
export const boxSizes = [1,1,2,3,3,4,4];
export const matchingRows = adapterSizes.map(adapter => ({ adapter, fitting: boxSizes.map(size => size <= adapter) }));
export const matchingCount = matchingRows.reduce((sum,row) => sum + row.fitting.filter(Boolean).length, 0);

export const conditionalGridExample: WorkedExample = {
  title: "Koşulu sağlayan çekilişlerden isteneni bul",
  prompt: "1–8 yazılı sekiz fişten iki farklı fiş çekiliyor. En az bir fiş 3’ün katı. İki fişin toplamının da 3’ün katı olma olasılığı nedir?",
  strategy: "Önce verilen koşulu sağlayan fiş çiftlerini say. İstenen çiftleri yalnız bu yeni örnek uzayda ara.",
  steps: [
    { label: "Bütün çiftleri ve koşulu say", explanation: "8 farklı fişten 28 sırasız çift var. 3 veya 6 içermeyen 6 fiş 15 çift verir. Geriye koşulu sağlayan 13 çift kalır.", expression: "C(8,2) − C(6,2) = 28 − 15 = 13", figureTitle: conditionalGridTitle },
    { label: "İkinci fişin kalanını denetle", explanation: "İlk fiş 3’ün katıysa toplamın 3’ün katı olması için öteki fiş de 3’ün katı olmalıdır. Böyle tek çift {3, 6}." },
    { label: "Olasılığı yaz", explanation: "Koşulu sağlayan 13 eş olası çift içinde istenen bir çift var.", expression: "P = 1/13" },
  ],
  answer: "1/13",
  check: "3 ve 6 farklı fişlerdir. İkisi de 3’ün katıdır ve toplamları 9’dur.",
  pitfall: "28, koşuldan önceki çift sayısıdır. Koşullu sorunun paydasında 13 kalır.",
};

export const matchingGridExample: WorkedExample = {
  title: "Aynı boydaki kapları farklı seçimler olarak say",
  prompt: "Boyları 1, 2, 3 ve 4 olan dört farklı kapak, boyları 1, 1, 2, 3, 3, 4, 4 olan yedi farklı kap. Bir kapak kendi boyuna eşit veya daha küçük kaplara uyar. Rastgele bir kapak ve bir kap seçiliyor. Uyum olasılığı kaç?",
  strategy: "Her somut kapağı her somut kapla eşleştir. Aynı boydaki iki kap ayrı seçilebilir. Uyan çiftleri boy kuralıyla işaretle.",
  steps: [
    { label: "Bütün karşılaşmaları say", explanation: "Dört kapak ve yedi ayrı kap var. Dört boy etiketi olsa da yedi kap seçilebilir.", expression: "4 · 7 = 28", figureTitle: matchingGridTitle },
    { label: "Her kapağın uyan kap sayısını say", explanation: "Boy 1 için 2, boy 2 için 3, boy 3 için 5, boy 4 için 7 kap uyar.", expression: "2 + 3 + 5 + 7 = 17" },
    { label: "Oranı hesapla", explanation: "28 eş olası çiftin 17’si uyumlu.", expression: "P = 17/28" },
  ],
  answer: "17/28",
  check: "En büyük kapak her kaba uyar. En küçük kapak, iki adet küçük kapla eşleşir.",
  pitfall: "Boy etiketleri eş olasılıklı dört seçim değildir. Rastgele belirlenen şey ayrı ayrı kapların kendisidir.",
};
