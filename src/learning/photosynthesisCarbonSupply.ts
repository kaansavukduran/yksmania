import type { WorkedExample } from "./guides/types";

export const carbonSupplyTitle = "CO₂ artarken hızın yatay kaldığı aralığı bul";
export const carbonSupplyPlateau = 6;
export const carbonSupplyRate = (relativeCO2: number) => Math.min(relativeCO2, carbonSupplyPlateau) * 2;

export const carbonSupplyExample: WorkedExample = {
  title: "CO₂ artışına hangi aralık yanıt veriyor?",
  prompt: "Işık ve sıcaklık sabit tutulan temsilî grafikte bağıl CO₂ düzeyi önce 2’den 5’e, sonra 7’den 9’a artırılıyor. Fotosentez hızı iki aralıkta kaç göreli birim artar?",
  strategy: "Her aralığın başı ve sonundaki düşey değerleri grafikten oku.",
  steps: [
    { label: "Yükselen bölümdeki iki noktayı oku", explanation: "Bağıl CO₂ 2 iken hız 4, 5 iken 10. Fark 6 göreli birim.", figureTitle: carbonSupplyTitle },
    { label: "Platodaki iki noktayı oku", explanation: "Bağıl CO₂ 7 ve 9 olduğunda hız iki durumda da 12. Fark sıfır." },
    { label: "İki aralığı yorumla", explanation: "İlk aralıkta CO₂ artışına hız yanıt verir. İkinci aralıkta sabit koşullar altında daha fazla CO₂ hız artışı sağlamaz." },
  ],
  answer: "İlk aralıkta 6 göreli birim, ikinci aralıkta 0.",
  check: "Bağıl CO₂ ile göreli hızın farklı eksenlerde olduğunu kontrol et.",
  pitfall: "Temsilî eşik değerini, değişik bitki ve ortamlar için geçerli bir gerçek derişim kabul etme.",
};
