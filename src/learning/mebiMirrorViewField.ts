import type { GuideSection, WorkedExample } from "./guides/types";

export const mirrorViewFieldTitle = "Görüş alanı sorusunda neyin sabit olduğunu söyle";
export const mirrorViewFieldSolutionTitle = "Duvardaki aralığın iki sınırını birleştir";
export const wallToMirror = 5;
export const mirrorHeight = 1.2;

export function wallFieldHeight(eyeDistance: number) {
  return mirrorHeight * (wallToMirror + eyeDistance) / eyeDistance;
}

export const mirrorViewFieldSection: GuideSection = {
  title: mirrorViewFieldTitle,
  figureTitle: mirrorViewFieldTitle,
  paragraphs: [
    "Üç yöntem aynı iki sınırı verir. İlkinde gözden aynanın iki ucuna çiz ve ışın çizgilerini normalle eşit açı yapacak biçimde yansıt. Sınırlar arasındaki duvar bölgesi aynada görünür.",
    "İkincisinde gözün sanal görüntüsünden ayna uçlarına doğrular çiz. Doğruları aynanın önündeki duvara uzat. Üçüncüsünde her ayna ucuna normal çiz ve geliş yönünü o normale göre simetrik olarak kur.",
    "Bu modelde ayna 1,2 m, duvar aynadan 5 m uzakta ve yeterince yüksektir. Gözden aynaya olan uzaklığı değiştirerek aynı duvarda görülen aralığı karşılaştır. Tam boy aynada kişinin kendi bedenini görmesi başka bir geometridir.",
  ],
};

export const mirrorViewFieldExample: WorkedExample = {
  title: "Yaklaşınca duvarın ne kadarı görünür?",
  prompt: "Ayna 1,2 m yüksekliğinde, duvar aynadan 5 m uzakta. Göz aynanın merkez hizasında ve aynadan 1,5 m ötede. Duvardaki görünür yükseklik kaç metredir?",
  strategy: "Gözün aynadaki görüntüsünden ayna uçlarına ve duvara iki sınır çiz. Aynada ve duvarda oluşan üçgenleri karşılaştır.",
  steps: [
    { label: "İki uzaklık", explanation: "Sanal göz aynaya 1,5 m, duvara ise 1,5 + 5 = 6,5 m uzaktadır." },
    { label: "Oranı kur", expression: "H / 1,2 = 6,5 / 1,5", explanation: "İki üçgen aynı iki sınır ışınını paylaştığı için genişlikleri eksen boyunca uzaklıkla orantılıdır.", figureTitle: mirrorViewFieldSolutionTitle },
  ],
  answer: "Duvarda 5,2 m yüksekliğinde bir aralık görünür.",
  check: "Aynanın yüksekliği 1,2 m. Daha uzaktaki duvardaki görünür aralık bunun 6,5/1,5 katıdır.",
  pitfall: "Sanal göz ile duvarın uzaklığını 5 m almak. 5 m ayna ile duvar arasındadır.",
};
