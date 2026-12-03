import type { WorkedExample } from "./guides/types";

export const woodGrowthTitle = "Gövde kalınlaştıkça dış dokular nasıl değişir?";
export const peridermTitle = "Mantar kambiyumu ve koruyucu dış yapı";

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
