import type { WorkedExample } from "./guides/types";

export const primeRegionsTitle = "Bir sayı Venn şemasının hangi parçasında?";
export const primeRegionValues = [12, 18, 15, 45, 30, 9, 14, 13] as const;
export const primeRegionSets = [{ letter: "A", prime: 3 }, { letter: "B", prime: 2 }, { letter: "C", prime: 5 }] as const;

export function multipleMembership(value: number) {
  return primeRegionSets.filter(({ prime }) => value % prime === 0).map(({ letter }) => letter).join("");
}

export const primeRegionsExample: WorkedExample = {
  title: "Kesişimde kalıp üçüncü çemberin dışında ol",
  prompt: "A, B ve C sırasıyla 3’ün, 2’nin ve 5’in pozitif katları. 12, 18, 15, 45 ve 30 sayılarından hangileri (A ∩ B) ∖ C ve (A ∩ C) ∖ B bölgelerine girer?",
  strategy: "Önce bulunması gereken iki üyeliği denetle. Sonra dışarıda kalması gereken üçüncü kümeyi kontrol et.",
  steps: [
    { label: "Ortak üyeliği kavra", explanation: "Her iki bölgede de A var. Tüm adaylar 3’e bölünüyor.", figureTitle: primeRegionsTitle },
    { label: "İki farklı çifti denetle", explanation: "12 ve 18 çift, 5’e bölünmüyor. 15 ile 45 5’e bölünüyor ve tek." },
    { label: "Üçlü kesişimi ayır", explanation: "30, üçünün de katı. İki ikili kesişime girse de kümelerden çıkarılan üçüncü kümede yer alıyor." },
  ],
  answer: "(A ∩ B) ∖ C için 12 ve 18. (A ∩ C) ∖ B için 15 ve 45.",
  check: "30’un noktası üç çemberin ortak kısmında görünür.",
  pitfall: "Kesişimde olmayı ikili bölgeye girmek için yeterli sayma. Fark işlemi üçüncü kümeyi çıkarır.",
};
