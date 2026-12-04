export const ovarianAnatomyTitle = "Yumurtalık, kanal ve rahmin konumu";
export const oviductSectionTitle = "Yumurta kanalında lümen ve kas duvarı";
export const oviductCiliaTitle = "Yumurta kanalında silli yüzey";
export const oviductJourneyTitle = "Döllenme ile ilk mitozların yeri";

export const ovarianRegions = [
  { title: "Yumurtalık", detail: "İki yumurtalık rahmin iki yanındadır. Oosit folikül içindeki tek hücredir. Folikül hücreleri onu destekler." },
  { title: "Yumurta kanalı", detail: "Saçaklı uç yumurtalığa yakındır ve ona kapalı bir boruyla bağlı değildir. Oosit tüpe alınır. Tüp rahim boşluğuna açılır." },
  { title: "Endometriyum", detail: "Rahmin iç tabakasıdır. Kenarı izleyen kesik çizgi bu tabakanın boşluğa bakan sınırını gösterir." },
  { title: "Serviks ve vajina", detail: "Serviks rahmin dar alt kısmıdır ve vajinaya açılır. Vajina ile idrarın çıktığı üretra ayrı yapılardır." },
] as const;

export const oviductAnatomySupplements = [
  { title: "Folikülde oosit ile destek hücrelerini ayır", figureTitle: "Folikülde oosit ile destek hücrelerini ayır", paragraphs: [] },
  { title: oviductJourneyTitle, figureTitle: oviductJourneyTitle, paragraphs: [] },
  { title: "Serviks, vajina ve üretranın ayrı açıklıkları", figureTitle: "Serviks, vajina ve üretranın ayrı açıklıkları", paragraphs: [] },
  {
    title: ovarianAnatomyTitle, figureTitle: ovarianAnatomyTitle, appendSection: true as const,
    paragraphs: [
      "Yumurtalıklar rahmin iki yanında yer alır. Folikül hücreleri oositi çevreler ve östrojen üretimine katkı verir. Yumurtlamadan sonra oluşan sarı cisim progesteron üretiminde önemlidir.",
      "Yumurta kanalının yumurtalığa yakın ucu saçaklıdır, rahme yakın bölümü daha dardır. Tüpün iç yüzeyindeki silli ve salgı yapan hücreler ile dıştaki düz kas tabakası, hücrenin kanal boyunca taşınmasına katkı sağlar.",
      "Rahim mesanenin arkasında yer alır. Kaslı duvarın iç tarafındaki damar zengini doku endometriyumdur. Serviks rahim boşluğunu vajinaya bağlar. Vajina ve üretranın dış açıklıkları ayrıdır.",
    ],
    summary: "Yumurtalık, açık saçaklı uç, kanal ve rahim sırasını izle. Serviks rahmi vajinaya bağlar.",
  },
  {
    title: oviductSectionTitle, figureTitle: oviductSectionTitle, appendSection: true as const,
    paragraphs: ["Enine kesitte açık renkli lümen, içine doğru uzanan kıvrımlar ve dıştaki kas duvarı görülür. Lümen tüpün iç boşluğudur. Kas duvarı fotoğrafta daha dıştadır ve canlı dokudaki hareketle taşınmaya katkı verir."],
    summary: "Tüpün iç boşluğunu ve bu boşluğun çevresindeki kas duvarını ayır.",
  },
  {
    title: oviductCiliaTitle, figureTitle: oviductCiliaTitle, appendSection: true as const,
    paragraphs: ["Daha yakından bakınca lümene bakan hücre kenarındaki ince uzantılar seçilir. Bunlar hareketli sillerdir. Tüpün düz kası da taşınmaya katkı verir. Bu sabit görüntüden hareket hızı okunamaz."],
    summary: "Tüpün iç yüzeyi lümene bakar. Oositi taşıyan hareket, siller ve düz kasla ilişkilidir.",
  },
];
