import type { GuideSection, WorkedExample } from "./guides/types";

export const crookesTitle = "Crookes radyometresinde gazın rolü";
export const crookesPhotoTitle = "Gerçek Crookes radyometresi";
export const crookesExampleTitle = "Gaz çok azalınca";

export const crookesModes = [
  { label: "Ampulde seyrek gaz var", detail: "Koyu yüz daha fazla ışık soğurup ısınır. Seyrek gazın kanat kenarlarındaki sıcaklık farkına tepki vermesi dönmeye katkı sağlar." },
  { label: "Gaz yok denecek kadar az", detail: "Aynı aydınlatmada çok az gaz kalırsa gazın oluşturduğu dönme etkisi çok zayıflar." },
] as const;

export const crookesSection: GuideSection = {
  title: crookesTitle,
  figureTitle: crookesTitle,
  paragraphs: [
    "Crookes radyometresinin cam haznesinde hafif kanatlar bulunur. Kanatların bir yüzü koyu, bir yüzü yansıtıcıdır. Haznedeki gazın çoğu çekilmiştir ve içinde hâlâ seyrek gaz bulunur.",
    "Işık geldiğinde koyu yüz daha çok ışık soğurup daha fazla ısınabilir. Kanat kenarlarında oluşan sıcaklık farkı seyrek gazın hareketini ve kanada uyguladığı kuvveti etkiler. Bu düzenekteki gözlenen dönme büyük ölçüde bu ısıl gaz etkisinden gelir.",
    "İki gaz koşulunu açıp aynı hareket sürgüsünü kullan. Seyrek gaz etkiliyken şema kanatların dönmesini gösterir. Gaz yok denecek kadar az olduğunda bu ısıl dönme etkisi çok zayıflar. Çizim dönme hızını ölçmez.",
    "Işık enerji ve momentum taşır. Bu, gözlenen her dönmenin doğrudan ışığın momentum aktarımından geldiğini göstermez. Crookes radyometresinde gazın katkısını ayrı düşün.",
  ],
};

export const crookesPhotoSection: GuideSection = {
  title: "Cam haznenin içindeki kanatlar",
  figureTitle: crookesPhotoTitle,
  paragraphs: [
    "Gerçek radyometre fotoğrafında ince bir dik mil ve ona bağlı açık ve koyu kanat yüzleri görünür. İçeride kalan seyrek gaz fotoğrafta görülemez. Gaz koşulu, hareket şemasında ayrı seçilir.",
  ],
};

export const crookesExample: WorkedExample = {
  title: "Aynı ışık altında gaz azaltılırsa ne değişir?",
  prompt: "Bir Crookes radyometresi seyrek gaz varken ışık altında dönüyor. Işık ve kanatlar aynı kalıyor. Kalan gaz yok denecek kadar azalırsa gazın oluşturduğu dönme etkisi ne olur?",
  strategy: "Değiştirilen tek koşulu bul. Gaz kaynaklı etkiyi ışığın doğrudan momentum aktarımından ayır.",
  steps: [
    { label: "Değişen koşul", explanation: "Kalan gaz miktarı azaldı. Işığın gelişi ve kanat yüzleri aynı." },
    { label: "Dönmeye etkisi", explanation: "Kanat kenarlarında etkili olabilecek çok daha az gaz kaldığı için ısıl dönme etkisi zayıflar.", figureTitle: crookesExampleTitle },
  ],
  answer: "Seyrek gazın oluşturduğu dönme etkisi zayıflar.",
  check: "Modelde aynı hareket sürgüsünü iki gaz koşulunda dene. Fotoğraftaki koyu ve yansıtıcı yüzlerin iki durumda da var olduğunu hatırla.",
  pitfall: "Işık enerji taşıyor diye gözlenen dönmeyi tümüyle ışık basıncı ölçümü saymak.",
};
