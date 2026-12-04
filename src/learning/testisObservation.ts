import type { GuideSection } from "./guides/types";

export const testisTissueTitle = "Mikroskopta tüpçüğün içi ve arası";
export const reproductiveGlandTableTitle = "Üç yardımcı bezin salgı yolu";

const ducts: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: ["Bez", "Salgı nereye katılır?", "Salgının katkısı"],
  rows: [
    ["Seminal kese", "Kanalı vas deferens ile birleşir ve ejakülasyon kanalını oluşturur.", "Besin ve sıvı bileşenleri sağlar."],
    ["Prostat", "Küçük kanallarla üretranın prostat içindeki bölümüne açılır.", "Semenin sıvı ve enzim bileşenlerine katkı verir."],
    ["Bulboüretral bez", "Kanalları üretranın peniste uzanan ilk bölümüne açılır.", "Kayganlaştırıcı mukus üretra ortamına katkı verir."],
  ],
};

export const testisObservationSupplements = [
  {
    title: "Seminifer tüpçükte hücrelerin düzeni",
    figureTitle: "Seminifer tüpçükte hücrelerin düzeni",
    paragraphs: [],
  },
  {
    title: "Mayoz I ve II sonunda dört hücre",
    figureTitle: "Mayoz I ve II sonunda dört hücre",
    paragraphs: [],
  },
  {
    title: "Taşıma yolunu birleşme noktasından izle",
    figureTitle: "Taşıma yolunu birleşme noktasından izle",
    paragraphs: [],
  },
  {
    title: testisTissueTitle, figureTitle: testisTissueTitle, appendSection: true as const,
    paragraphs: [
      "Yetişkin insan testisinden alınmış kesitte yuvarlak ve oval tüpçükleri bul. Açık renkli merkez lümen, onu çeviren koyu tabakalar tüpçük duvarıdır. Komşu tüpçükler arasında ayrı bir doku bulunur.",
      "Gelişen sperm hücreleri tüpçük duvarında, olgunlaşan hücreler lümene yakın kısımda bulunur. Sertoli hücreleri bu duvar içinde destek sağlar. Testosteron üreten Leydig hücreleri tüpçüklerin arasındadır. Fotoğrafta alanları ayır, tek tek hücre türlerini yanındaki çizimle karşılaştır.",
    ],
    summary: "Lümen boşluğu, tüpçük duvarı ve tüpçükler arasındaki dokuyu ayrı göster.",
  },
  {
    title: reproductiveGlandTableTitle, appendSection: true as const, table: ducts,
    paragraphs: [
      "Sperm epididimisten vas deferense, ardından ejakülasyon kanalı üzerinden üretraya ilerler. Yardımcı bezlerin salgıları bu güzergâha farklı noktalardan katılır. Sperm hücresiyle ona eklenen salgılar birlikte semeni oluşturur.",
      "Sperm, mesanenin yanından geçen kanalda taşınır. Mesanenin içinden geçmez. Üretra idrar ve semen için ortak son kanaldır. Kanla taşınan testosteronu bu kanal güzergâhına yerleştirme.",
    ],
    summary: "Güzergâhı baştan sona izle. Bezlerin katıldığı yerleri tüpçük içindeki hücre oluşumuyla karıştırma.",
  },
];
