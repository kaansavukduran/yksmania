import type { WorkedExample } from "./guides/types";

export const polygonProductsTitle = "Çokgenlerin ortak çarpanlarını işaretle";

export function consecutivePolygonProducts(firstLabel: number) {
  const numerator = Array.from({ length: 8 }, (_, index) => firstLabel + index + 1);
  const denominator = numerator.slice(1, -1);
  const ends = [numerator[0], numerator[7]] as const;
  return { numerator, denominator, ends, quotient: ends[0] * ends[1] };
}

export const polygonProductsExample: WorkedExample = {
  title: "İki çokgen işleminde ortak çarpanları sadeleştir",
  prompt: "n kenarlı bir kutuda k yazıyorsa kutunun değeri k+1’den başlayarak n ardışık sayının çarpımıdır. 7 yazılı sekizgenin değerini 8 yazılı altıgenin değerine böl. Sonuç 3 yazılı üçgenle mi, 2 yazılı üçgenle mi gösterilir?",
  strategy: "Kenar sayısı kaç çarpan olduğunu, içteki sayı ilk çarpanın bir eksiğini gösterir. Bölümü bulunca iki üçgeni aynı kuralla hesapla.",
  steps: [
    { label: "İki çarpımı oku", explanation: "Sekizgen 8’den 15’e, altıgen 9’dan 14’e kadar. Aralıklar dahil uçlarla sayılır.", figureTitle: polygonProductsTitle },
    { label: "Ortak çarpanları iptal et", explanation: "9’dan 14’e kadar altı sayı payın ve paydanın içinde birer kez bulunur. Sadeleşince payın iki ucu kalır.", expression: "8 × 15 = 120" },
    { label: "Sonucu üçgenlere uygula", explanation: "3 yazılı üçgende 4 × 5 × 6 = 120. 2 yazılı üçgende 3 × 4 × 5 = 60." },
  ],
  answer: "3 yazılı üçgen",
  check: "Büyük çarpımın iki ucu, küçük çarpımın dışında kalır.",
  pitfall: "Kutunun içindeki sayıyı çarpan olarak başa ekleme.",
};
