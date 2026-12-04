export const carryingTimeTitle = "Taşıma kapasitesine iki yönden yaklaş";
export const capacity = 120;
export const weeklyGrowth = 0.55;
export const firstSizes = [8, 160] as const;

export function logisticWeek(week: number, initialSize: number) {
  const size = capacity / (1 + (capacity / initialSize - 1) * Math.exp(-weeklyGrowth * week));
  return { size, rate: weeklyGrowth * size * (1 - size / capacity) };
}

export const carryingTimeSupplement = {
  title: carryingTimeTitle,
  figureTitle: carryingTimeTitle,
  appendSection: true as const,
  paragraphs: [
    "Kaynakların uzun süre sürdürebildiği birey sayısı taşıma kapasitesidir. Modelde besin ve yaşam alanı sabit, K = 120 bireydir. 8 bireyle başladığında önce mutlak artış küçüktür, orta bölümde büyür, K’ya yaklaşırken yine yavaşlar. Buna S biçimli büyüme denir.",
    "160 bireyle başlarsan sayı başlangıçta K’nın üzerindedir. Model bu durumda azalış gösterir. Gerçek canlı toplulukları da geçici olarak kapasiteyi aşabilir. Mevsim, besin, rekabet ve yaşam alanı değiştikçe ortamın taşıyabildiği sayı değişebilir.",
    "Sürgüde hafta ilerlerken iki değeri ayrı oku. Eğrinin yüksekliği toplam sayıyı, eğimi ise birey sayısının hangi hızla değiştiğini gösterir. Bu modelde en hızlı mutlak artış 60 bireyde, yani K/2 düzeyindedir. K’ya yaklaşmak popülasyonun durduğu anlamına gelmez, net değişim giderek küçülür.",
  ],
  summary: "K çevreye bağlı bir sınır modelidir. Sayının artması ile artışın hızlanması farklı durumlardır.",
};
