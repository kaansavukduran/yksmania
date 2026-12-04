export const phosphateTransferTitle = "Kreatin fosfatın verdiği fosfatı takip et";
export const muscleEnergySharesTitle = "Efor süresine göre örnek ATP payları";
export const twitchTimingTitle = "Tek seğirme, frekans ve motor birim katılımı";

export const muscleEnergySupplements = [
  {
    title: phosphateTransferTitle,
    figureTitle: phosphateTransferTitle,
    paragraphs: ["Kasın kullanabildiği ATP sürekli yenilenir. Kreatin fosfat efor sırasında ADP’ye fosfat aktarabilir. Toparlanma sırasında ATP kullanılarak depo yeniden oluşabilir. Bir yönde hangi bileşenin azaldığını karşı yönde hangi bileşenin yenilendiğiyle karşılaştır."],
    summary: "Kreatin fosfat + ADP ⇌ kreatin + ATP. Efor ve toparlanmada net aktarım yönü değişebilir.",
    appendSection: true as const,
  },
  {
    title: muscleEnergySharesTitle,
    figureTitle: muscleEnergySharesTitle,
    paragraphs: ["Aynı yüzde ölçeğinde üç süre örneğini seç. Kısa yoğun efor ile uzun süren örnekte hangi çubuğun daha yüksek olduğuna bak. Hücre içinde enerji yolları birlikte katkı verebilir. Glikojenden gelen glikoz birimleri glikolize girer, devam eden metabolik yollar oksijen kullanımı ve etkinlik koşullarına göre farklı katkılar yapar."],
    summary: "Kaynak grafiğinde kısa eforda laktatla ilişkili yolun, uzun eforda oksijenli solunumun örnek payı yüksektir.",
    appendSection: true as const,
  },
  { title: twitchTimingTitle, figureTitle: twitchTimingTitle, paragraphs: [] },
];
