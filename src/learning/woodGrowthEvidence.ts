import type { WorkedExample } from "./guides/types";

export const woodGrowthTitle = "Gövde kalınlaştıkça dış dokular nasıl değişir?";
export const peridermTitle = "Mantar kambiyumu ve koruyucu dış yapı";
export const annualRingTitle = "Yıllık halkada iki farklı odun";
export const earlywoodPhotoTitle = "Erken ve geç odunun mikroskop kesiti";
export const annualRingsPhotoTitle = "Gövde kesitinde büyüme halkaları";

const woodExample: WorkedExample = {
  title: "İki kambiyumun ürünlerini ayır",
  prompt: "Odunsu bir gövdenin kesitinde içe yeni ksilem, dışa yeni floem ve daha dışta koruyucu mantar hücreleri görülüyor. Bu üç ürünü hangi kambiyum oluşturur?",
  strategy: "İlk iki ürünün iletim görevini, mantar hücrelerinin dış koruma görevini düşün.",
  steps: [
    { label: "Damar kambiyumu", expression: "İçe ikincil ksilem, dışa ikincil floem", explanation: "Bir damar kambiyumu tabakası iki tarafında farklı iletim dokuları üretir.", figureTitle: woodGrowthTitle },
    { label: "Mantar kambiyumu", expression: "Dışa mantar, içe felloderm", explanation: "Mantar kambiyumu, damar kambiyumundan daha dışta yer alır ve koruyucu periderm tabakasını oluşturur.", figureTitle: peridermTitle },
  ],
  answer: "İkincil ksilem ve floem damar kambiyumundan, mantar hücreleri mantar kambiyumundan gelişir.",
  check: "İki dışa ok farklı hücre tabakalarından çıkar ve farklı ürünlerde biter.",
  pitfall: "Damar kambiyumunun dışa ürettiği floemi mantar doku sanmak.",
};

export const woodGrowthSupplements = [
  { title: "Damar kambiyumunun iki yanı", figureTitle: "Damar kambiyumunun iki yanı", paragraphs: [] },
  { title: "Odun ve kabuk aynı sınır değildir", figureTitle: "Odun ve kabuk aynı sınır değildir", paragraphs: [] },
  {
    title: woodGrowthTitle,
    figureTitle: woodGrowthTitle,
    paragraphs: [
      "Genç gövdenin birincil iletim dokuları arasında damar kambiyumu gelişebilir. Bu tabaka içe yeni ksilem, dışa yeni floem ekledikçe gövde kalınlaşır. En yeni ikincil iletim hücreleri kambiyuma yakın oluşur.",
      "Çevre büyüdükçe ilk epidermis parçalanabilir. Mantar kambiyumunun oluşturduğu periderm dışta koruyucu tabaka oluşturur. Bazı odunsu gövdelerde daha içte yeni mantar kambiyumları gelişebilir.",
    ],
    summary: "Damar kambiyumu içe ksilem, dışa floem ekler. Yeni iletim hücreleri kambiyuma yakın oluşur. Mantar kambiyumu ile ürünleri dış korumaya katkı verir.",
    appendSection: true as const,
    examples: [woodExample],
  },
  {
    title: peridermTitle,
    figureTitle: peridermTitle,
    paragraphs: [],
    summary: "Periderm dıştan içe mantar, mantar kambiyumu ve fellodermden oluşabilir. Mantar kambiyumunun iki yönü damar kambiyumunun ürünleriyle karıştırılmaz.",
  },
];

export const annualRingSupplements = [
  { title: annualRingTitle, figureTitle: annualRingTitle, paragraphs: [] },
  {
    title: earlywoodPhotoTitle,
    figureTitle: earlywoodPhotoTitle,
    paragraphs: [
      "Sarıçam kesitinde açık bölgede daha geniş hücre boşlukları, koyu şeritte ise daha dar hücre boşlukları görülür. Açık bölge erken odun, koyu şerit geç odundur. Lümen, hücrenin çeperiyle çevrili iç boşluğudur.",
      "Odunun bu fotoğrafında önce hücre boşluğuna, sonra çevresindeki çepere bak. Açık ve koyu bantlar arasındaki fark, hücrelerin bu iki özelliğiyle ilişkilidir.",
    ],
    summary: "Bu sarıçam kesitinde açık erken odunun hücre boşlukları, koyu geç odununkilerden daha geniştir.",
    appendSection: true as const,
  },
  {
    title: annualRingsPhotoTitle,
    figureTitle: annualRingsPhotoTitle,
    paragraphs: [
      "Kesitin merkezinden kenara doğru iç içe büyüme bantlarını izle. Bir önceki mikroskop fotoğrafındaki hücre farkı, bu kez bütün kesitte açık ve koyu bantlar olarak görünür.",
      "Halka genişliğini çevre koşulları etkileyebilir. Su, sıcaklık ve büyümeyi sınırlayan başka etkenler birlikte değişebilir. Bir halkadan tek başına kesin yağış miktarı çıkarılamaz. Kesitin gövdedeki yüksekliği ve halkaların yıllık düzeni bilinmeden ağaca kesin yaş vermek de mümkün değildir.",
    ],
    summary: "Yıllık düzeni doğrulanmış bir örnekte bir erken ve onu izleyen bir geç odun bandı birlikte bir büyüme dönemini gösterir.",
    appendSection: true as const,
  },
];
