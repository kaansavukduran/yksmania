import type { WorkedExample } from "./guides/types";

export const crystalPhotoLicence = "https://creativecommons.org/licenses/by-sa/4.0/";
export const crystalSamples = [
  { title: "Halit ve iyonik kristal", label: "Halit (NaCl)", type: "İyonik", observed: "Kaya tuzunda birbiri üzerine büyümüş düz yüzlü, köşeli kristaller görülür.", actual: "Halit örgüsünü Na⁺ ve Cl⁻ iyonları oluşturur. İyon yükleri fotoğraftan okunmaz. Katı kristalin uzun mesafede hareketli iyonu azdır.", author: "Zbynek Burival", file: "Halite-rock-salt-inowroclaw-poland.jpg", revision: "955511610" },
  { title: "Elmas ve kovalent ağ", label: "Elmas (C)", type: "Kovalent ağ", observed: "Çok sayıda kesilmiş, ışığı farklı yönlerde yansıtan taş görülür.", actual: "Elmasta C atomları üç boyutlu ağ kurar. Taşın görünen yüzeylerini kesim de şekillendirir. Ağdaki bağları dış görünüşten sayamayız.", author: "Gemsparkdiamonds", file: "Assortment_of_diamonds.jpg", revision: "984477792" },
  { title: "Şeker ve moleküler kristal", label: "Sakkaroz (C₁₂H₂₂O₁₁)", type: "Moleküler", observed: "Pütürlü yüzeyden bir araya getirilmiş küçük taneler seçilir. Büyük küp, şeker tanelerinin sıkıştırıldığı biçimdir.", actual: "Sakkaroz moleküllerini kristalde moleküller arası etkileşimler tutar. Büyük küpün şeklinden iyon örgüsü çıkmaz.", author: "Dietmar Rabich", file: "Würfelzucker_--_2018_--_3564.jpg", revision: "1308933354" },
  { title: "Altın ve metalik kristal", label: "Altın (Au)", type: "Metalik", observed: "Altın örneğinin düzensiz dış yüzeyinde parlak, sarı bölgeler var.", actual: "Altın metalinde yayılmış elektronlar akım taşır. Bir örnek parlak olabilir, fakat tek fotoğraf saflığı veya iletkenliği ölçmez.", author: "Stephan Tournay", file: "Gold_Nugget.jpg", revision: "1275107163" },
] as const;

export function crystalSourceURL({ file, revision }: typeof crystalSamples[number]) {
  return `https://commons.wikimedia.org/w/index.php?title=${encodeURIComponent(`File:${file}`)}&oldid=${revision}`;
}

const example: WorkedExample = {
  title: "Tuz da şeker de köşeli görünüyorsa",
  prompt: "Halit fotoğrafındaki taneler ile preslenmiş küp şeker köşeli görünüyor. Bu iki örneğin aynı tür kristal olduğunu söyleyebilir miyiz? İç birimlerini karşılaştır.",
  strategy: "Önce gözlenen şekli, sonra örneğin bilinen tanecik yapısını yaz.",
  steps: [
    { label: "Halitin iç birimi", explanation: "Na⁺ ve Cl⁻ bir iyon örgüsü kurar. Kenarların görünüşü iyon yükü ölçümü değildir.", figureTitle: crystalSamples[0].title },
    { label: "Şekerin iç birimi", explanation: "Sakkaroz ayrı moleküller halinde kristalleşir. Ürünün büyük küp biçimi presle verilmiştir.", figureTitle: crystalSamples[2].title },
  ],
  answer: "Halit iyonik, sakkaroz moleküler kristaldir. İki örneğin köşeli görünmesi sınıflarını eşitlemez.",
  check: "Birine iyon, ötekine molekül yazılabiliyor. Sınıflama iç birime dayanıyor.",
  pitfall: "Dış geometriyi tanecikler arası etkileşimin tek kanıtı saymak.",
};

export const crystalPhotoSupplements = crystalSamples.map((sample, index) => ({
  title: sample.title,
  figureTitle: sample.title,
  paragraphs: [sample.observed, sample.actual],
  summary: sample.actual,
  appendSection: true as const,
  ...(index === 2 ? { examples: [example] } : {}),
}));
