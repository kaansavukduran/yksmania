import type { WorkedExample } from "./guides/types";

export const triangleAreaBandsTitle = "Eşit yükseklik ile eşit alanı karşılaştır";

export function triangleAreaBands(count: number, equalArea: boolean) {
  return Array.from({ length: count }, (_, index) => {
    const lowerShare = (index + 1) / count;
    const upperShare = index / count;
    return equalArea
      ? { top: Math.sqrt(upperShare), bottom: Math.sqrt(lowerShare), fraction: `1/${count}` }
      : { top: upperShare, bottom: lowerShare, fraction: `${2 * index + 1}/${count ** 2}` };
  });
}

export const triangleAreaBandsExample: WorkedExample = {
  title: "Üstteki bir şeridin alanı ne kadar artar?",
  prompt: "160 cm² alanlı eşkenar üçgen önce tabana paralel çizgilerle eşit yükseklikte dört şeride ayrılıyor. Sonra kesim çizgileri, dört şeridin alanı eşit olacak biçimde yer değiştiriyor. En üstteki şeridin alan artışı kaç cm²’dir?",
  strategy: "Her durumda üst üçgenin tüm alandaki payını bul.",
  steps: [
    { label: "İlk kesimde yükseklik oranını bul", explanation: "En üstteki kesit, yüksekliğin dörtte birinde. Benzer üçgenlerin alan oranı, karşılıklı yükseklik oranının karesidir.", expression: "(1/4)² = 1/16", figureTitle: triangleAreaBandsTitle },
    { label: "Eşit alan kesimindeki payı bul", explanation: "Dört şeridin alanı eşit ve toplam alan 160 cm². En üsttekinin payı 1/4, alanı 40 cm²." },
    { label: "Yeni alandan ilk alanı çıkar", explanation: "İlk kesimde en üst bölge 160/16 = 10 cm².", expression: "40 − 10 = 30 cm²" },
  ],
  answer: "30 cm²",
  check: "Eşit alan kesiminde en üstteki yüksekliğin oranı √(1/4) = 1/2 olur.",
  pitfall: "Eşit şerit yüksekliği verildiğinde alanları baştan eşit varsayma.",
};
