import type { GuideSection } from "./guides/types";

export const fertilizationStepsTitle = "Spermin geçtiği üç ayrı sınır";

export const fertilizationSteps = [
  {
    name: "Folikül hücreleri",
    detail: "İkincil oosit, folikül kökenli hücrelerle çevrilidir. Sperm bu dış hücrelerin arasından ilerler.",
  },
  {
    name: "Zona pellusida",
    detail: "Oositi saran zona pellusida, hücre zarının dışında yer alan bir örtüdür. Spermin akrozom tepkimesi bu örtüyü geçmesine katkı verir.",
  },
  {
    name: "Hücre zarları birleşir",
    detail: "Sperm ve oositin zarları birleşir. Oositin etkinleşmesiyle kortikal granüllerin içeriği salınır ve örtü ek spermlerin girişini zorlaştıracak biçimde değişir.",
  },
  {
    name: "İki çekirdek katkısı",
    detail: "Oosit mayoz II’yi tamamlar. Spermden ve oositten gelen haploit takımlar aynı hücrede yer alır. Zigotun ilk mitozu daha sonra gerçekleşir.",
  },
] as const;

const boundaries: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: ["Yapı", "Şekildeki konum", "Olay"],
  rows: [
    ["Folikül hücreleri", "En dıştaki ayrı yuvarlak hücreler", "Sperm hücrelerin arasından geçer."],
    ["Zona pellusida", "Hücre zarının dışındaki kalın örtü", "Akrozom tepkimesi ve spermin hareketi geçişe katkı verir."],
    ["Oosit zarı", "Sitoplazmayı sınırlayan iç çizgi", "Sperm zarıyla birleşme gerçekleşir."],
    ["Kortikal granüller", "Oosit zarının altında", "İçerik dışarı salınınca örtüde ek sperm girişini sınırlayan değişim olur."],
  ],
};

export const fertilizationStepsSupplements = [
  {
    title: fertilizationStepsTitle,
    figureTitle: fertilizationStepsTitle,
    appendSection: true as const,
    table: boundaries,
    paragraphs: [
      "Döllenme çoğunlukla yumurta kanalının ampulla adı verilen geniş bölümünde başlar. Folikül hücreleri, zona pellusida ve oosit zarı dıştan içe üç ayrı sınırdır. Kortikal granüller oositin içinde, zarın hemen altında bulunur.",
      "Bir spermin zarla birleşmesi oositi etkinleştirir. Oosit mayoz II’yi tamamlar ve zar altındaki granüllerin içeriği örtüyü değiştirir. Çizimde son adım, iki haploit çekirdek katkısının aynı hücrede bulunmasını gösterir.",
      "Üreme güçlüğünde yumurtlama, tüpler, rahim ve spermle ilgili etkenler ayrı değerlendirilir. Tek bir anatomik çizim kişiye tanı koymak için kullanılamaz.",
    ],
    summary: "Dış hücreler, zona pellusida ve oosit zarı ayrı sınırlar. Zarların birleşmesi oositi etkinleştirir ve mayoz II tamamlanır.",
  },
];
