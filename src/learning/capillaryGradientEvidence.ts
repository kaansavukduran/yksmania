export const capillaryGradientTitle =
  "Kılcal boyunca basınç farkının yönünü bul";

export const capillaryGradientSupplements = [
  {
    title: "Klasik Starling modelinin iki karşı etkisi",
    figureTitle: "Klasik Starling modelinin iki karşı etkisi",
    paragraphs: [],
  },
  {
    title: capillaryGradientTitle,
    figureTitle: capillaryGradientTitle,
    appendSection: true as const,
    paragraphs: [
      "Klasik örnekte kılcal damardaki basınç girişte 40 mmHg, çıkışta 15 mmHg ve bu iki nokta arasında doğrusal azalıyor kabul edilir. Plazma proteinlerinin içe çeken karşı etkisi, 25 mmHg alınır. İki çizginin kesiştiği %60 konumunda bu iki etkinin farkı sıfırdır.",
      "Gerçek dokularda damar yüzeyi, doku sıvısının basıncı ve geçirgenlik sonucu değiştirir. Dokuya geçen sıvının ve bazı proteinlerin kana dönmesine lenf damarları katkı verir. Basınç farkı tek başına taşınan sıvı hacmini vermez.",
    ],
    summary:
      "Klasik örnekte 40 − 25 = +15 mmHg dışa, 15 − 25 = −10 mmHg içe eğilim verir. İki çizgi %60’ta kesişir.",
  },
];
