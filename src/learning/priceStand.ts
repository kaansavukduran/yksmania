import type { WorkedExample } from "./guides/types";

const prices = [6, 10, 14, 18, 22, 26] as const;
const fixedBack = 22;
export const frontChoices = prices.filter(price => price < fixedBack);
export const priceStandTitle = "Üç sütunda ucuz ürünü öne yerleştir";

export function standArrangements(frontMiddle: number) {
  if (!frontChoices.some(price => price === frontMiddle)) return [];
  const remaining = prices.filter(price => price !== fixedBack && price !== frontMiddle);
  return remaining.flatMap((frontLeft, leftIndex) => remaining.slice(leftIndex + 1).map(backLeft => {
    const [frontRight, backRight] = remaining.filter(price => price !== frontLeft && price !== backLeft);
    return {
      front: [frontLeft, frontMiddle, frontRight],
      back: [backLeft, fixedBack, backRight],
    };
  }));
}

export const priceStandExample: WorkedExample = {
  title: "Tezgâhta öndeki ürün arkadakinden ucuz",
  prompt: "Altı ürünün fiyatı 6, 10, 14, 18, 22 ve 26 TL. Tezgâhın ön ve arka sırası üçer bölmeden oluşuyor. 22 TL’lik ürün arka ortada sabit. Her sütunda öndeki arkadakinden ucuz olacaksa kaç düzen vardır?",
  strategy: "Önce kısıtlı orta sütunu kur. Kalan ürünlerden sol sütunu seç. Her sütunun sırasını fiyat belirler.",
  steps: [
    { label: "Ön ortadaki ürünü seç", explanation: "Ön ortada 22 TL’den ucuz dört seçenek var. 26 TL’lik ürün ön ortaya gelemez.", figureTitle: priceStandTitle },
    { label: "Sol sütun için iki ürünü ayır", explanation: "Kalan dört üründen ikisini seçmenin altı yolu var. Ucuz ürün önde olduğundan sıraları belirli.", expression: "C(4; 2) = 6" },
    { label: "Sağ sütunu yerleştir ve çarp", explanation: "Son iki ürün sağ sütuna, ucuz olan öne gelecek biçimde yerleşir.", expression: "4 × 6 = 24" },
  ],
  answer: "24 düzen",
  check: "Her ön orta seçimi için çizimde altı farklı sol sütun çifti bulunur.",
  pitfall: "Sütundaki iki ürünü ters sırada ikinci kez sayma. Koşul sıralarını zaten belirliyor.",
};
