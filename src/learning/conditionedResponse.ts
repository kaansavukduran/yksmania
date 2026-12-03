import type { WorkedExample } from "./guides/types";

export const conditioningTitle = "Eşleştirmeden önce ve sonra tepkiyi izle";
export const conditioningCases = [
  { name: "Önce besin", signal: false, food: true, response: true, interpretation: "Besin bu tepkiyi eşleştirme olmadan ortaya çıkarır." },
  { name: "Önce ses", signal: true, food: false, response: false, interpretation: "Bu ses tek başına başlangıçta gözlenen tepkiyi oluşturmaz." },
  { name: "Birlikte sunulan uyaranlar", signal: true, food: true, response: true, interpretation: "Aynı ses ile besin bir arada sunulduğunda tepki gözlenir. Bu ara gözlem sesin tek başına yeterli olduğunu göstermez." },
  { name: "Sonra yalnız ses", signal: true, food: false, response: true, interpretation: "Aynı ses tek başına artık tepki oluşturur. İkinci ve dördüncü durum karşılaştırıldığında öğrenme anlaşılır." },
] as const;

export const conditioningExample: WorkedExample = {
  title: "Bir tepkinin öğrenildiği hangi karşılaştırmadan anlaşılır?",
  scopeNote: "2018 AYT’deki tarihsel gözlemin değerlendirme biçimidir. 2026 TTKB’nin temel refleks yayı çizimi, öğrenilmiş tepkinin devre modeli değildir.",
  prompt: "Bir örnek veri kartında ekşi bir yiyecek ağız sulandırıyor. Kısa bir ritim tek başına aynı tepkiyi oluşturmuyor. Ritim ve yiyecek eşleştirildikten sonra yalnız ritim duyulduğunda ağız sulanması kaydediliyor. Hangi iki gözlem öğrenmeyi gösterir?",
  strategy: "Aynı uyaranı eşleştirmeden önce ve sonra karşılaştır. Her iki gözlemde de yiyeceğin olup olmadığını denetle.",
  steps: [
    { label: "Eşleştirme öncesine bak", explanation: "Ritim tek başına duyulduğunda tepki yoktur.", figureTitle: conditioningTitle },
    { label: "Aynı uyaranı yeniden gözle", explanation: "Eşleştirme sonrasında yiyecek olmadan aynı ritim duyulur. Bu kez tepki vardır." },
    { label: "Aradaki farkı yorumla", explanation: "Gösterilen uyaran aynı, tepki farklıdır. Öğrenmeye ilişkin kanıt bu karşılaştırmadır." },
  ],
  answer: "Yalnız ritmin duyulduğu önceki ve sonraki gözlemler.",
  check: "Yiyecek iki karşılaştırma anında da kapalıdır.",
  pitfall: "İki uyaran birlikteyken görülen tepkiyi, ritmin tek başına işe yaradığının kanıtı sayma.",
};
