export const motorUnitsTitle = "Bir motor nöronun hangi lifleri uyardığını izle";
export const neuromuscularTitle = "Motor uç plaktan kalsiyumun geri dönüşüne";

export const muscleSignalSupplements = [
  {
    title: motorUnitsTitle,
    figureTitle: motorUnitsTitle,
    paragraphs: ["Bir motor birim, motor nöron ve onun uyardığı liflerin bütünüdür. Aynı birime ait lifler dokuda yan yana dizilmek zorunda değildir. Önce yalnız A birimini çalıştır, sonra B’yi de kat. Değişen, devreye giren liflerin sayısıdır. Tek lifteki elektriksel uyarı ile bütün kasın derecelenen kuvvetini ayrı düşün."],
    summary: "Bir motor nöronun uyardığı kas lifleri motor birimi oluşturur. Yeni birimler katılınca bütün kasın kuvveti artabilir.",
    appendSection: true as const,
  },
  {
    title: neuromuscularTitle,
    figureTitle: neuromuscularTitle,
    paragraphs: ["Motor uç plak kas zarının sinapsa bakan özelleşmiş bölümüdür. Sinir ucundan salınan asetilkolin buradaki reseptöre bağlanır. Kas zarındaki uyarı kalsiyumun hücre içindeki depodan çıkmasını tetikler. Kalsiyum aktin üzerindeki bağlanma yerlerinin açılmasını sağlar. Uyarı sonlandığında kalsiyum ATP kullanan pompalarla depoya döner."],
    summary: "Asetilkolin sinirden kasa iletiyi başlatır. Kas içinde kalsiyum bağlanma bölgelerini açar ve gevşemede depoya döner.",
    appendSection: true as const,
  },
  { title: "Sarkomer haritası: Z, A, I ve H", figureTitle: "Sarkomer haritası: Z, A, I ve H", paragraphs: [] },
  { title: "Kalsiyum kilidi ve çapraz köprü döngüsü", figureTitle: "Kalsiyum kilidi ve çapraz köprü döngüsü", paragraphs: [] },
];
