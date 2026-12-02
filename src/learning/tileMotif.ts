import { poly, rot, v, type FigureDef } from "./sectionFigures/figureKit";

export const tileMotifTitle = "Sekiz köşeli motifi karelerden oku";

const halfSide = 3;
const cut = halfSide * (Math.SQRT2 - 1);
const square = [v(halfSide, halfSide), v(-halfSide, halfSide), v(-halfSide, -halfSide), v(halfSide, -halfSide)];
const rotated = square.map((point) => rot(point, 45));
const overlap = [v(halfSide, cut), v(cut, halfSide), v(-cut, halfSide), v(-halfSide, cut), v(-halfSide, -cut), v(-cut, -halfSide), v(cut, -halfSide), v(halfSide, -cut)];

export const tileMotifFigure: FigureDef = {
  caption: "İkinci kareyi aynı merkez çevresinde 45° döndür. Dıştaki uçlarla ortadaki ortak bölgeyi ayrı say.",
  alt: "Bir karenin üzerine aynı merkezli ve 45 derece dönmüş eş kare eklenir. Sekiz dış uç görünür. Ortak alan sekizgendir.",
  steps: ["Birinci kare", "45° dönmüş ikinci kare"],
  draw: (_value, step) => ({
    els: step === 0
      ? [poly(square, { tone: "a", fill: "a" })]
      : [poly(square, { tone: "a" }), poly(rotated, { tone: "b", dash: true }), poly(overlap, { tone: "c", fill: "c" })],
    readout: step === 0
      ? ["Kare. Dört eş kenar, dört dik açı."]
      : [`Sekiz dış uç. Ortak alanın ${overlap.length} kenarı var. Bu ortak alan bir sekizgendir.`],
  }),
};

export const tileMotifSupplement = {
  title: tileMotifTitle,
  figureTitle: tileMotifTitle,
  appendSection: true as const,
  paragraphs: [
    "Konya Karatay Çini Eserler Müzesi’nde sergilenen Kubad-Abad Sarayı çinileri arasında sekiz köşeli yıldız, haç ve kare biçimli parçalar bulunur. Şemadaki iki kare, yıldız biçimini geometriyle incelemek için kurulmuş bir modeldir.",
    "Aynı merkezli eş karelerden birini 45° döndür. Her karenin dört köşesi diğer karenin dışına çıkar, böylece sekiz uç görürüz. İki karenin ortak bölgesi ayrı bir çokgendir. Bu bölgenin sınırındaki sekiz kenarı sayarak ortadaki sekizgeni bul.",
  ],
  summary: "Kubad-Abad çinilerinde yıldız ve kare biçimleri kullanılmıştır. Aynı merkezli iki kare 45° farkla yerleştirildiğinde sekiz dış uç ve ortada sekizgen bir ortak alan oluşur.",
};
