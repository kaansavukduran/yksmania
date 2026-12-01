import { derivativeExampleAt, derivativeNumber, derivativeSignTitle } from "./derivativeSign";
import type { WorkedExample } from "./guides/types";

const example: WorkedExample = {
  title: "Yerel tepe ile mutlak en yüksek değeri ayır",
  prompt: "f(x)=x³−3x fonksiyonunu [−1,5; 2,5] aralığında incele. Nerede artıp azalıyor? İç yerel ekstremumları ve aralıkta aldığı en büyük ve en küçük değerleri bul.",
  strategy: "f′ kökleri aralığı böler. İşaret değişiminden iç davranışı çıkar. Mutlak değerler için f’nin iç adaylarını uçlarla karşılaştır.",
  steps: [
    { label: "Türevi çarpanlarına ayır", expression: "f′(x)=3(x−1)(x+1)", explanation: "İç kritik girdiler −1 ve 1. Kökler, işareti inceleyeceğin üç aralığı ayırır.", figureTitle: derivativeSignTitle },
    { label: "Her bölgede işareti oku", expression: "+ | 0 | − | 0 | +", explanation: "Solda artar, ortada azalır, sağda tekrar artar. −1’de yerel maksimum, 1’de yerel minimum oluşur." },
    { label: "İki ucu iç noktalara ekle", explanation: "Dört adayın f değerleri sırayla 1,125, 2, −2 ve 8,125. 8,125 sağ uçta, −2 iç noktada alınır." },
  ],
  answer: "Artma [−1,5; −1] ve [1; 2,5]. Azalma [−1; 1]. İç yerel maksimum f(−1)=2, iç yerel minimum f(1)=−2. Mutlak en büyük f(2,5)=8,125, mutlak en küçük f(1)=−2.",
  check: "Sağ uçtaki 8,125, iç tepedeki 2’den büyük. Grafiğin iki iç dönüşünün yüksekliğini uç değerleriyle karşılaştır.",
  pitfall: "Yalnız f′=0 denkleminin köklerini karşılaştırma. Kapalı aralıkta iki uç da adaydır.",
};

export const derivativeSignSupplement = {
  title: derivativeSignTitle,
  figureTitle: derivativeSignTitle,
  appendSection: true as const,
  paragraphs: [
    "Önce f′(x)=3x²−3’ün işaretini bul. −1’den önce pozitif, −1 ile 1 arasında negatif, 1’den sonra pozitif. Sürgüyü bu üç bölgede gezdirerek grafiğin yönünü teğetle karşılaştır. Teğetin yüksekliği ile eğimi ayrı sayılardır.",
    "İç adaylarla birlikte kapalı aralığın uçlarını da tabloya yaz. Yerel tepe, yakınındaki değerlerden büyüktür. Bütün aralıkta en büyük olanı görmek için diğer adayların yüksekliklerine de bak.",
    "İkinci adımda f(x)=x³ grafiğinde x=0’a gel. Yatay teğet var. Türev 0’ın solunda ve sağında pozitif kaldığı için fonksiyon burada yön değiştirmez.",
  ],
  summary: "Önce f′ işaretiyle artma ve azalma aralıklarını ayır. + → − iç yerel maksimum, − → + iç yerel minimum. İşaret değişmiyorsa yatay teğet tek başına ekstremum vermez. Kapalı aralıkta f değerlerini iç adaylar ve iki uçta karşılaştır.",
  table: {
    layout: "table" as const,
    headers: ["Aday x", "f(x)", "f′(x)", "Konumu"],
    rows: ([[-1.5, "Sol uç"], [-1, "İç yerel maksimum"], [1, "İç yerel minimum"], [2.5, "Sağ uç"]] as const)
      .map(([x, position]) => {
        const result = derivativeExampleAt(x, 0);
        return [derivativeNumber(x), derivativeNumber(result.value), derivativeNumber(result.slope), position];
      }),
  },
  examples: [example],
};
