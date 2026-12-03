import type { WorkedExample } from "./guides/types";

export const visibleDiscTitle = "Görünen daire parçasının kirişini bul";
export const circleScaleTitle = "Aynı merkezlerde iki farklı teğetliği karşılaştır";

export const discRadius = 5;
export function visibleDisc(height: number) {
  const centerToLine = discRadius - height;
  const halfChord = Math.sqrt(discRadius ** 2 - centerToLine ** 2);
  return { centerToLine, halfChord, width: 2 * halfChord };
}

export const centersGap = 15;
export function scaledCircles(scale: number) {
  const big = 4 * scale;
  const small = scale;
  const outerSum = big + small;
  const innerDifference = big - small;
  return { big, small, outerSum, innerDifference,
    state: centersGap > outerSum ? "ayrı" : centersGap === outerSum ? "dıştan teğet" : centersGap > innerDifference ? "iki noktada kesişir" : centersGap === innerDifference ? "içten teğet" : "iç içe",
  };
}

export const visibleDiscExample: WorkedExample = {
  title: "Su çizgisindeki genişliği yarım kirişten ölç",
  prompt: "Yarıçapı 5 cm olan bir daire maketini yatay bir çizginin arkasına indiriyorsun. Dairenin en üst noktası çizginin 1 cm üstünde kaldığında, çizgi üzerinde daireye ait görünen genişlik kaç cm?",
  strategy: "Yarıçap ile görünen yüksekliği ayır. Merkezden kirişe dik inerek bir dik üçgen kur.",
  steps: [
    { label: "Merkezden yatay çizgiye uzaklığı bul", explanation: "Çizgi en üst noktanın 1 cm altında. Merkez en üst noktanın 5 cm altında, öyleyse çizgi merkezin 4 cm üstünde.", expression: "5 − 1 = 4", figureTitle: visibleDiscTitle },
    { label: "Yarım kirişi Pisagor’la bul", explanation: "5 cm yarıçap hipotenüs. Düşey kenar 4 cm. Yatay kenar kirişin yarısı.", expression: "√(5² − 4²) = 3" },
    { label: "Her iki yarıyı birleştir", explanation: "Merkezden inen dik doğru kirişi iki eş parçaya böler.", expression: "2 · 3 = 6" },
  ],
  answer: "6 cm",
  check: "Görünen yükseklik 5 cm olunca çizgi merkezden geçer ve genişlik 10 cm olur.",
  pitfall: "Çizgiden tepeye olan 1 cm’yi dik üçgenin düşey kenarı sanma. Bu kenar çizgiden merkeze kadar olan 4 cm’dir.",
};

export const circleScaleExample: WorkedExample = {
  title: "Çemberler büyürken dış ve iç teğeti bul",
  prompt: "Merkezleri birbirinden 15 cm uzakta iki çember var. Başlangıç yarıçapları 4 cm ve 1 cm. İki yarıçapı aynı katsayıyla büyütüyoruz. İlk dıştan ve ilk içten teğetlik hangi katsayılarda olur?",
  strategy: "Merkez mesafesi sabit. Dış teğette yarıçapların toplamını, iç teğette farkını kullan.",
  steps: [
    { label: "Dış teğetlik için toplamı eşitle", explanation: "Çemberler dıştan teğetken temas noktası merkezlerin arasındadır. Toplam merkezlerin uzaklığına eşit.", expression: "4k + k = 15 ⇒ k = 3", figureTitle: circleScaleTitle },
    { label: "İç teğetlik için farkı eşitle", explanation: "İç teğette küçük çember büyük çemberin içinde. Merkezler ile temas noktası aynı doğruda.", expression: "4k − k = 15 ⇒ k = 5" },
    { label: "Aradaki durumu denetle", explanation: "k=4 için yarıçap farkı 12, toplamı 20. Merkezler arası 15 bu iki ölçü arasında olduğu için iki kesişim var." },
  ],
  answer: "Dış teğet k=3, iç teğet k=5.",
  check: "3’te 12+3=15. 5’te 20−5=15. Merkez uzaklığı iki durumda da aynı.",
  pitfall: "Yarıçapları büyütmek merkezleri hareket ettirmez. Dış teğetliğin toplamını iç teğetliğe uygulama.",
};
