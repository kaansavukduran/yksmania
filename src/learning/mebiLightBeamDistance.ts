import type { GuideSection, WorkedExample } from "./guides/types";

export const lightBeamDistanceTitle = "Noktasal kaynak ve paralel demet";
export const lightBeamExampleTitle = "Aynı uzaklık artışı iki farklı sonuç verir";
export const lightParallelExampleTitle = "Paralel ışınlar aynı aralıkta kalır";
export const firstSurfaceM = 2;
export const pointSourceCd = 144;
export const parallelBeamLx = 36;

export const pointBeamIlluminance = (metres: number) => pointSourceCd / metres ** 2;

export const lightBeamDistanceSection: GuideSection = {
  title: lightBeamDistanceTitle,
  figureTitle: lightBeamDistanceTitle,
  paragraphs: [
    "Noktasal kaynaktan açılarak yayılan ışık, uzaklaştıkça daha geniş bir alana dağılır. Aynı doğrultuda ışına dik küçük ölçüm yüzeyini kaynaktan iki kat uzağa koyarsan ideal modelde birim alana düşen ışık dörtte bire iner.",
    "İdeal paralel demette ışınlar birbirinden uzaklaşmaz. Demet soğurulmuyorsa ve ölçüm yüzeyi bütünüyle demetin içinde kalıyorsa enine dağılım uzaklıkla değişmez. Aynı küçük yüzeyi aynı açıyla daha uzağa koymak bu modelde aydınlanmayı değiştirmez.",
    "A ve B, ölçümü sırayla yaptığımız iki konumu gösterir. Önce noktasal kaynağı, sonra paralel demeti seç. B’yi ileri geri taşı ve aynı uzaklık değişiminin iki durumda nasıl sonuç verdiğine bak.",
  ],
};

export const lightBeamDistanceExample: WorkedExample = {
  title: "Aynı sensör 2 metreden 4 metreye taşınırsa",
  prompt: "Dik bir ışık sensörü bir kez ideal 144 cd noktasal kaynakla, bir kez düzgün paralel demetle aydınlatılıyor. 2 m’de iki ölçüm de 36 lx. Aynı koşullarda sensörü 4 m’ye alınca sonuçlar ne olur?",
  strategy: "Önce demetin uzaklaştıkça genişleyip genişlemediğini belirle.",
  steps: [
    { label: "Noktasal kaynak", expression: "144/4² = 9 lx", explanation: "Uzaklık iki katına çıktığı için aydınlanma dörtte bire iner.", figureTitle: lightBeamExampleTitle },
    { label: "Paralel demet", explanation: "Işınlar paralel ve ortam soğurmuyorsa aydınlanma 36 lx kalır.", figureTitle: lightParallelExampleTitle },
  ],
  answer: "Noktasal kaynakla 9 lx, paralel demetle 36 lx ölçülür.",
  check: "A ve B ölçümlerini aynı demette karşılaştır. Değişmeyen açıya uzaklık etkisi karıştırılmaz.",
  pitfall: "I/r² ilişkisini ışığın nasıl yayıldığını kontrol etmeden her demete uygulamak.",
};
