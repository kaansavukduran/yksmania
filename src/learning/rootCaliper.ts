import type { WorkedExample } from "./guides/types";

export const caliperTitle = "Dört kare birleşince kenar kaç katına çıkar?";
export const caliperExample: WorkedExample = {
  title: "Dört seramikten bir kare",
  prompt: "Her biri 10 cm² olan dört kare seramiği boşluk bırakmadan iki sıra ve iki sütun hâlinde yerleştir. Büyük karenin kenarı hangi iki milimetre çizgisi arasına düşer?",
  strategy: "Önce bir seramiğin kenarını bul. Büyük karenin bir kenarında kaç seramik olduğunu say. Son olarak cetveldeki iki değerin karesini alanla karşılaştır.",
  steps: [
    { label: "Bir seramiği ölç", expression: "3,1² = 9,61 < 10 < 10,24 = 3,2²", explanation: "Kenar √10 cm. Cetvelde 31 ile 32 mm arasına düşer." },
    { label: "Bir sırayı izle", expression: "√10 + √10 = 2√10", explanation: "Bir sırada iki seramik var. Kenar iki katına çıkarken alan dört katına çıkar. (2√10)² = 40." },
    { label: "Yeni kenarı sınırla", expression: "6,3² = 39,69 < 40 < 40,96 = 6,4²", explanation: "6,3 cm ölçüsü 63 mm, 6,4 cm ölçüsü 64 mm eder." },
  ],
  answer: "Kenar 2√10 cm. Cetvelde 63 ile 64 mm arasındadır.",
  check: "İlk karenin alt sınırı olan 31 mm’yi ikiyle çarpınca 62 mm bulunur. Bu yalnızca bir alt sınırdır. Yeni kenar için ardışık iki çizgiyi yeniden sınamak gerekir.",
  pitfall: "Dört seramik kullanıldığı için bir kenarı da dörtle çarpmak.",
};

export const caliperSupplement = {
  title: caliperTitle, appendSection: true as const, figureTitle: caliperTitle, examples: [caliperExample],
  paragraphs: [
    "Karede uzunlukla genişlik aynıdır. Kenara s dersek alan s × s = s² olur. Verilen alandan uzunluğa dönmek için karekök al. Uzunluk negatif olamayacağı için s² = 9 denklemindeki iki adaydan yalnız 3 cm, alanı 9 cm² olan karenin kenarıdır.",
    "Önce tek bir seramiği ölç. Bir santimetre on milimetredir. Kenar bir çizgiye tam denk gelmiyorsa hemen solundaki ve sağındaki ölçüleri santimetreye çevirip karelerini al. Alan bu iki sonuç arasındaysa doğru çizgileri buldun.",
  ],
  summary: "Aynı boyda dört kareyi iki sıra ve iki sütuna diz. Alan 4 katına, kenar 2 katına çıkar. √(4A) = 2√A. Cetveldeki yaklaşık değeri tam kökle karıştırma.",
};
