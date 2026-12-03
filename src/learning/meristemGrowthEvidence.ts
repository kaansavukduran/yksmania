import type { WorkedExample } from "./guides/types";

export const plantSystemsTitle = "Bitkide büyümenin kaynağı";
export const primaryTissuesTitle = "Birincil dokulara giden yollar";

const meristemPlacementExample: WorkedExample = {
  title: "Uca mı, yana mı bakarsın?",
  prompt: "Bir bitkinin yeni sürgünü uzuyor, eski gövde parçası kalınlaşıyor. İki değişim için şekilde hangi bölgeleri incelersin?",
  strategy: "Boy artışı ve çap artışı için iki ayrı yer bul.",
  steps: [
    { label: "Boy artışı", explanation: "Sürgünün uç meristemi yeni hücreler sağlar. Hücreler büyüyüp farklılaşırken sürgün uzar.", figureTitle: plantSystemsTitle },
    { label: "Çap artışı", explanation: "Odunsu gövdenin yan meristemleri yeni dokular oluşturarak kalınlaşmaya katkı verir.", figureTitle: plantSystemsTitle },
  ],
  answer: "Uzama için sürgün ucunu, kalınlaşma için eski gövdenin yan büyüme bölgesini incele.",
  check: "İki ok farklı bölge ve farklı büyüme yönü gösterir. İki büyüme aynı bitkide birlikte görülebilir.",
  pitfall: "Kalınlaşmayı sürgün ucuna eklenen bir uzunluk gibi düşünmek.",
};

export const meristemGrowthSupplements = [
  {
    title: "Kök ucundaki sıralı bölgeler",
    figureTitle: "Kök ucundaki sıralı bölgeler",
    paragraphs: [],
  },
  {
    title: plantSystemsTitle,
    figureTitle: plantSystemsTitle,
    paragraphs: [],
    summary: "Kök sistemi toprak altında çalışır. Sürgün sistemi gövde, yaprak, çiçek ve meyveyi kapsar. Kök ve sürgün uçlarındaki meristemler uzamaya, bazı bitkilerdeki yanal meristemler kalınlaşmaya katkı verir.",
    examples: [meristemPlacementExample],
  },
  {
    title: primaryTissuesTitle,
    figureTitle: primaryTissuesTitle,
    paragraphs: [],
    summary: "Uç meristem yeni hücrelerin oluşmasını sağlar. Hücrelerin bir bölümü meristem özelliğini sürdürür. Diğerleri büyüyüp birincil örtü, temel ve iletim dokularına farklılaşabilir.",
  },
];
