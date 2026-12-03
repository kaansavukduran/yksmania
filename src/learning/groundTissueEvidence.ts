import type { GuideSection } from "./guides/types";

export const potatoStarchPhotoTitle = "Patateste nişasta tanelerini bul";
export const angularCollenchymaPhotoTitle = "Nane gövdesinde köşe kollenkiması";
export const collenchymaTitle = "Kollenkima: büyüyen bölgeye esnek destek";

const storageTable: GuideSection["table"] = {
  layout: "table",
  headers: ["Örnek", "Depolanan madde"],
  rows: [["Kaktüs gövdesi", "Su"], ["Zeytin meyvesi", "Yağ"], ["Fasulye tohumu", "Protein"], ["Patates yumrusu", "Nişasta"]],
};

export const groundTissueSupplements = [
  {
    title: "Depo parankimasında farklı maddeler",
    paragraphs: [],
    table: storageTable,
  },
  {
    title: collenchymaTitle,
    figureTitle: collenchymaTitle,
    paragraphs: [],
  },
  {
    title: potatoStarchPhotoTitle,
    figureTitle: potatoStarchPhotoTitle,
    paragraphs: [
      "Patates yumrusundaki amiloplastlar nişasta depolayan plastitlerdir. İyotla boyanan bu görüntüde koyu mavi görünen yuvarlak ve oval taneleri bul. Taneleri çevreleyen daha geniş düzensiz sınırlar, depo hücrelerinin çeperlerini ayırt etmene yardım eder.",
    ],
    summary: "Patates yumrusunda nişasta, depo parankiması hücrelerinin amiloplastlarında birikir.",
    appendSection: true as const,
  },
  {
    title: angularCollenchymaPhotoTitle,
    figureTitle: angularCollenchymaPhotoTitle,
    paragraphs: [
      "Nane gövdesinin dış kenarına yakın küçük, çokgen hücreleri büyüt. Birkaç hücrenin birleştiği köşelerde çeperin nasıl genişlediğine bak. Levha kollenkimasında ise daha kalın olan yüzler organın yüzeyine paraleldir. İki konumu önceki çizimde karşılaştır.",
    ],
    summary: "Köşe kollenkimasında çeper kalınlaşması özellikle hücre köşelerindedir. Levha kollenkimasında organ yüzeyine paralel çeperler daha kalındır.",
    appendSection: true as const,
  },
];
