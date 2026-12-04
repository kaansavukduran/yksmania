import type { GuideSection, WorkedExample } from "./guides/types";

export const refractionPairTitle = "Işıkla su dalgasını aynı sınırda karşılaştır";
export const refractionPairSolutionTitle = "Havadan suya 30 dereceyle giriş";
export const refractionSpeedRatio = 3 / 4;

export function refractionPairAngles(incident: number) {
  const rad = incident * Math.PI / 180;
  const transmitted = Math.asin(refractionSpeedRatio * Math.sin(rad));
  return { rad, transmitted, exitDegrees: transmitted * 180 / Math.PI };
}

export const refractionPairSection: GuideSection = {
  title: refractionPairTitle,
  figureTitle: refractionPairTitle,
  paragraphs: [
    "Bir su dalgası derin bölgeden sığ bölgeye geçerken, bir ışık ışını da havadan suya geçerken burada daha yavaş ilerler. Aynı eğik geliş açısında, düşük hızlı tarafa geçen ilerleme doğrultusu normale yaklaşır. Su dalgasının cephesi ise kendi ilerleme okuna diktir.",
    "İki modeli karşılaştırmak için hız oranını 3/4 seçtik. Sığ ve derin suda hız gerçek derinliklere ve dalganın türüne bağlıdır. Işık için suyun yaklaşık kırılma indisi 4/3’tür. Optik indis n = c/v ile tanımlanır. Buradaki hız sıralaması kütle yoğunluğundan çıkarılmaz.",
    "Dik geçişte geliş ve kırılma açıları 0° olur. İlerleme yönü düz kalır, ama yeni ortamda hız ve dalga boyu değişir. Kaynağın frekansı aynı kalır.",
  ],
};

export const refractionPairExample: WorkedExample = {
  title: "Havadan suya girerken açı ne kadar değişir?",
  prompt: "Havada n = 1, suda n ≈ 4/3. Bir ışın hava-su sınırındaki normale göre 30° ile geliyor. Kırılma açısı hangi aralıktadır?",
  strategy: "Önce sin r’yi indis oranıyla bul. Açıyı normalden oku.",
  steps: [
    { label: "Sinüs oranı", expression: "sin r = (1 ÷ (4/3)) × sin 30° = 3/8", explanation: "Su daha yavaş ortamdır, dolayısıyla sin r azalır." },
    { label: "Açı", expression: "r ≈ 22°", explanation: "Işın su içinde normale yaklaşır ve 30°’den daha küçük açı yapar.", figureTitle: refractionPairSolutionTitle },
  ],
  answer: "Yaklaşık 22°, yani 0° ile 30° arasında.",
  check: "Gelen ve kırılan ışın açılarını aynı normal çizgisine göre karşılaştır.",
  pitfall: "30° olarak verilen açıyı yüzeyden ölçmek veya indis oranını ters kurmak.",
};
