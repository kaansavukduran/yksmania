export const gastricWallDetailTitle = "Mide duvarının kıvrım ve kas yönleri";
export const colonRegionsTitle = "Kalın bağırsakta bölümleri sırayla bul";

export const gastricWallSupplements = [
  { title: "İki geçit arasında değişen bir depo", figureTitle: "İki geçit arasında değişen bir depo", paragraphs: [] },
  {
    title: gastricWallDetailTitle,
    figureTitle: gastricWallDetailTitle,
    paragraphs: ["Midenin iç yüzündeki kıvrımlarda salgı bezleri vardır. Lümenin altındaki bağ dokuda damar ve sinirler bulunur. Kas katmanında liflerin eğik, halkasal ve boyuna yerleşimi karıştırmaya katkı verir. Dış seroza organın komşu yüzeyler üzerinde hareket etmesini kolaylaştırır. Mukoza salgı ve koruma, kas ise mekanik karıştırma görevindedir."],
    summary: "Mide duvarının mukoza, bağ doku, düz kas ve seroza bölümleri farklı iş yapar. Düz kas lifleri üç yönde uzanır.",
    appendSection: true as const,
  },
];

export const intestinalRegionSupplements = [
  { title: "Bir tüpün farklı görevli bölgeleri", figureTitle: "Bir tüpün farklı görevli bölgeleri", paragraphs: [] },
  { title: "Kıvrım, villus ve mikrovillus üç ayrı ölçektir", figureTitle: "Kıvrım, villus ve mikrovillus üç ayrı ölçektir", paragraphs: [] },
  {
    title: colonRegionsTitle,
    figureTitle: colonRegionsTitle,
    paragraphs: ["İçerik ince bağırsağın sonundan çekuma girer. Çıkan kolon yukarı gider, yatay kolon karın boyunca uzanır, inen kolon aşağı iner. Sigmoid bölüm rektuma bağlanır. Kalın bağırsakta villus bulunmaz, su ve iyon emilimi sürer. Apendiks çekumun yanındaki çıkıntıdır."],
    summary: "Çekum → çıkan, yatay, inen ve sigmoid kolon → rektum → anal kanal. Kolon su ve iyonları emebilir.",
    appendSection: true as const,
  },
];
