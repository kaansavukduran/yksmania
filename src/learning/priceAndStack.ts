import type { WorkedExample } from "./guides/types";

export const tradeTitle = "Birim fiyat tablosunu iki işlemde kullan";
export const tradeExampleTitle = "İkinci satışın kârını bul";
export const tradePrices = { flatBuy: 3000, flatSell: 4000, landBuy: 16000, landSell: 20000 };
const formatNumber = new Intl.NumberFormat("tr-TR");

export const tradeTable = {
  headers: ["Birim", "Alış (TL)", "Satış (TL)"],
  rows: [
    ["1 m² konut", formatNumber.format(tradePrices.flatBuy), formatNumber.format(tradePrices.flatSell)],
    ["1 dönüm arsa", formatNumber.format(tradePrices.landBuy), formatNumber.format(tradePrices.landSell)],
  ],
  layout: "table" as const,
};

export function tradeFromArea(area: number) {
  const flatCost = area * tradePrices.flatBuy;
  const landCost = area * tradePrices.flatSell;
  const landArea = landCost / tradePrices.landBuy;
  const landRevenue = landArea * tradePrices.landSell;
  return { flatCost, landCost, landArea, landRevenue, landProfit: landRevenue - landCost };
}

export const tradeExample: WorkedExample = {
  title: tradeExampleTitle,
  prompt: "Bir konutun metrekaresi 3.000 TL’ye alınıp 4.000 TL’ye satılıyor. Bir dönüm arsa 16.000 TL’ye alınıp 20.000 TL’ye satılıyor. 144.000 TL’ye alınan konutun satış bedelinin tamamıyla arsa alınıyor. Yalnız arsanın satış kârı kaç TL?",
  strategy: "Önce konutun alanını bul. Konutun satış bedelini arsanın alış bedeli olarak kullan.",
  steps: [
    { label: "Konutun alanını çıkar", explanation: "144.000 TL ÷ 3.000 TL/m² = 48 m².", figureTitle: tradeTitle },
    { label: "Arsa alanını hesapla", explanation: "Konutun satış bedeli 48 × 4.000 = 192.000 TL. Bu tutarla 192.000 ÷ 16.000 = 12 dönüm arsa alınır." },
    { label: "Arsa kârını ayır", explanation: "12 × 20.000 = 240.000 TL arsa satış geliri. Kâr 240.000 − 192.000 = 48.000 TL." },
  ],
  answer: "Arsa satışının kârı 48.000 TL.",
  check: "Dönüm başına kâr 4.000 TL. 12 dönüm için yine 48.000 TL olur.",
  pitfall: "Konutun ilk maliyeti olan 144.000 TL’yi arsanın alış maliyeti olarak kullanırsan iki satışı karıştırırsın.",
};

export const stackTitle = "İç içe bardakların yüksekliğini karşılaştır";
export const stackExampleTitle = "İki kulenin toplam yüksekliğini tek kulede bul";
export const cupGap = 3;
export const firstCupHeight = (12 - 4 - 6 + 1) * cupGap;

export function stackHeight(cups: number) {
  return firstCupHeight + (cups - 1) * cupGap;
}

export function matchingStackCount(left: number, right: number) {
  const totalHeight = stackHeight(left) + stackHeight(right);
  return 1 + (totalHeight - firstCupHeight) / cupGap;
}

export const stackExample: WorkedExample = {
  title: stackExampleTitle,
  prompt: "İç içe geçen özdeş bardaklarda her ek bardak yüksekliği 3 cm artırıyor. 4 ve 6 bardaklı iki kulenin boyları toplamı, 12 bardaklı kulenin boyuna eşit. 7 ve 8 bardaklı iki kulenin toplam yüksekliğine kaç bardaklı kule ulaşır?",
  strategy: "İlk bardağın yüksekliği ile ek bardakların artışını ayır. Kule yüksekliğini h + (n − 1) · 3 olarak yaz.",
  steps: [
    { label: "İlk bardağın boyunu bul", explanation: "h + 9 ile h + 15’in toplamı h + 33’e eşittir. Dolayısıyla h = 9 cm." },
    { label: "İki kuleyi ayrı ölç", explanation: "7 bardaklı kule 9 + 6 · 3 = 27 cm, 8 bardaklı kule 9 + 7 · 3 = 30 cm.", figureTitle: stackTitle },
    { label: "Tek kuleye dön", explanation: "Toplam 57 cm. İlk 9 cm’yi çıkardıktan sonra 48 cm kalır. Bu, 48 ÷ 3 = 16 ek bardak ve ilk bardakla birlikte 17 bardaktır." },
  ],
  answer: "17 bardak.",
  check: "17 bardaklı kule 9 + 16 · 3 = 57 cm, tam olarak 27 + 30 cm.",
  pitfall: "7 + 8 = 15 bardak dersen iki başlangıç bardağı ile tek başlangıç bardağı arasındaki farkı hesaba katmazsın.",
};
