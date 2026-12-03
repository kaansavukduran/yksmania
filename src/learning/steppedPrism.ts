import type { WorkedExample } from "./guides/types";

export const steppedPrismTitle = "İki eş basamaklı parçada dış yüzeyi yeniden hesapla";
export const prismWidth = 10;
export const prismHeights = [6, 9, 12] as const;

export function steppedPrism(length: number, height: number, width = prismWidth) {
  const overlap = length / 2;
  const thin = height / 3;
  const thick = 2 * thin;
  const joinedLength = 2 * length - overlap;
  return {
    overlap,
    thin,
    thick,
    joinedLength,
    originalVolume: length * width * height,
    joinedVolume: joinedLength * width * thick,
    originalArea: 2 * (length * width + length * height + width * height),
    joinedArea: 2 * (joinedLength * width + joinedLength * thick + width * thick),
  };
}

export const steppedPrismExample: WorkedExample = {
  title: "Aynı parçalarla kurulan yeni prizmanın dış alanı",
  prompt: "12 cm uzunluğunda, 10 cm eninde, 9 cm yüksekliğinde bir prizma eş basamaklı iki parçaya ayrılıyor. Kesimde her parça boyunca iki basamak eşit uzunlukta. Yeniden birleştirmede iki ince uç tam üst üste geliyor ve dış yüzey basamaksız. Yeni prizmanın dış alanı kaç cm²?",
  strategy: "Yandan kesiti izle. Önce yeni yüksekliği ve ortak bölgeyi bul. Dış yüzeyleri yeni ayrıtlarla hesapla.",
  steps: [
    { label: "İnce ve kalın uçları ayır", explanation: "İlk gövdede aynı düşey kesit bir ince ve bir kalın parçadan oluşur. Yeniden birleşince iki ince uç üst üste konarak kalın uçla aynı yüksekliğe ulaşır.", figureTitle: steppedPrismTitle },
    { label: "Yeni ayrıtları bul", explanation: "İnce yüksekliğe t dersek kalın uç 2t. İlk yükseklik t+2t=9, dolayısıyla t=3. Üst üste gelen iki uç 6 cm uzunluğunda. En değişmez.", expression: "Birleşen ayrıtlar: 12 + 12 − 6 = 18 cm, 10 cm ve 6 cm" },
    { label: "Dış yüzeyleri topla", explanation: "Prizmada birbirine eş üç dikdörtgen yüz çifti var. Ortadaki temas yüzeyi dış alanın parçası değildir.", expression: "2(18·10 + 18·6 + 10·6) = 696 cm²" },
  ],
  answer: "696 cm²",
  check: "İlk hacim 12·10·9=1080 cm³. Yeni hacim 18·10·6=1080 cm³.",
  pitfall: "İki parçanın birleştiği 6 cm’lik kısmı toplam uzunlukta iki defa sayma.",
};
