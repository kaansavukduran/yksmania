import type { WorkedExample } from "./guides/types";

export const reciprocalHeightsTitle = "Yüksekliklerden üçgenin kurulup kurulmadığını denetle";
export const cornerCutTitle = "Köşe kesilince kaybolan ve açılan yüzleri say";

export const givenHeights = [5, 12] as const;
export const heightPicks = [2.5, 6, 10, 24] as const;
export function sidesFromHeights(otherHeight: number) {
  const orderedHeights = [...givenHeights, otherHeight].sort((a,b) => a - b);
  const weights = orderedHeights.map(height => 60 / height);
  const [long, medium, short] = weights;
  return { orderedHeights, weights, long, medium, short, possible: medium + short > long };
}

export const heightExample: WorkedExample = {
  title: "Yüksekliklerin ürettiği kenarları karşılaştır",
  prompt: "Bir üçgende bir kenar başka bir kenarın yarısı. Üçgenin iki yüksekliği 5 ve 12 cm. Üçüncü yükseklik 2,5, 6, 10 veya 24 cm alternatiflerinden hangisi olabilir?",
  strategy: "Kenarın yarısı, yüksekliğin iki katını gerektirir. Olası yükseklikleri ters orantılı kenar ölçülerine çevir ve üçgen eşitsizliğini denetle.",
  steps: [
    { label: "Yükseklik adaylarını kur", explanation: "5 ve 12 birbirinin iki katı değildir. Üçüncü yükseklik bunlardan birinin iki katı veya yarısıdır. Dört adayın hepsi bu ilk şartı sağlar." },
    { label: "Kenarları 60/h olarak karşılaştır", explanation: "Aynı üçgende taban ile yüksekliğin çarpımı sabittir. Şekli büyütüp küçültmek üçgen eşitsizliğini değiştirmez. Bu nedenle oranları görmek için 60’ı her yüksekliğe böl.", figureTitle: reciprocalHeightsTitle },
    { label: "En uzun kenarı öteki ikisiyle karşılaştır", explanation: "6 cm yüksekliğinde kenar oranları 12, 10 ve 5. 12 < 10+5. Diğer üç adayda en uzun kenar, öteki ikisinin toplamından daha uzundur.", expression: "12 < 15" },
  ],
  answer: "6 cm",
  check: "12 ve 6 yüksekliklerinin karşısındaki kenar oranları 5 ve 10’dur. Aralarında gerçekten iki kat ilişkisi vardır.",
  pitfall: "Üçgen eşitsizliğini yüksekliklerin kendisine uygulama. Yükseklikler önce ters orantılı kenar uzunluklarına dönüşür.",
};

export const cubeSide = 8;
export const cutDepthChoices = [2, 3, 4] as const;
export function cutCornerMeasures(width: number, depth: number) {
  const base = width * depth;
  const sideA = width * cubeSide;
  const sideB = depth * cubeSide;
  const removedVolume = base * cubeSide;
  return {
    width, depth, base, sideA, sideB, removedVolume,
    surfaceLoss: 2 * base,
    pieceSurface: 2 * (base + sideA + sideB),
    remainderVolume: cubeSide ** 3 - removedVolume,
    remainderSurface: 6 * cubeSide ** 2 - 2 * base,
  };
}

export const cornerCutExample: WorkedExample = {
  title: "Bir köşe parçasının hacmini ve yüzey farkını ayır",
  prompt: "Ayrıtı 8 cm olan küpten, üstten bakınca 3 cm × 4 cm dikdörtgen olan bir köşe parçası tabana kadar çıkarılıyor. Küpün hacmi ve dış yüzeyi ne kadar azalır? Çıkarılan parçanın toplam yüzeyi kaçtır?",
  strategy: "Üst ve alttaki kayıp alanları yan yüzlerdeki değişimden ayır. Çıkan parçanın kendi yüzeyini ayrıca hesapla.",
  steps: [
    { label: "Parçanın tabanını ve yüksekliğini belirle", explanation: "Kesilen parça dikdörtgenler prizması. Taban alanı 3 × 4, yüksekliği küpün ayrıtı olan 8 cm.", expression: "V = 3 × 4 × 8 = 96 cm³", figureTitle: cornerCutTitle },
    { label: "Eski dış yüzey ile yeni dış yüzeyi karşılaştır", explanation: "Kaybolan iki dik yan yüz kadar yeni dik yan yüz açılır. Üstte ve altta ise 12 cm²’lik birer parça kaybolur.", expression: "Fark = 2 × 3 × 4 = 24 cm²" },
    { label: "Parçanın altı yüzünü say", explanation: "Üç ayrı yüz alanının her birinden iki tane vardır.", expression: "2 · (3 × 4 + 3 × 8 + 4 × 8) = 136 cm²" },
  ],
  answer: "Hacim 96 cm³, dış yüzey 24 cm² azalır. Parçanın yüzeyi 136 cm².",
  check: "Kalan cismin hacmi 512 − 96 = 416 cm³, dış yüzeyi 384 − 24 = 360 cm².",
  pitfall: "Çıkarılan parçanın altı yüzü, ana cismin yüzeyindeki net değişime eşit değildir.",
};
