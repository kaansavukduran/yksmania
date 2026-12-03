import ovaryPhoto from "../../assets/lily-ovary-section-cc-by-sa.webp";
import tigerPhoto from "../../assets/tiger-lily-organs-cc0.webp";
import malePhoto from "../../assets/kiwi-male-cc-by-sa.webp";
import femalePhoto from "../../assets/kiwi-female-cc-by.webp";
import { femaleKiwiTitle, lilyOvaryTitle, maleKiwiTitle, tigerLilyTitle } from "../flowerDistribution";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

type PhotoFigure = Extract<SourceQuestionFigureSpec, { kind: "image" }>;
type Photo = { figure: PhotoFigure; url: string; credit: string; licence: { label: string; url: string } };

export const flowerDistributionPhotos = new Map<string, Photo>([
  [lilyOvaryTitle, {
    figure: {
      kind: "image", title: lilyOvaryTitle, src: ovaryPhoto, width: 918, height: 800,
      assetSHA256: "8e3b507d593bfec0b3c4fa6b3625e52905c3f1785b9d6b031b0468dbdd2cc6d2",
      alt: "Zambak yumurtalığının enine kesiti. Üç bölme çevrede, tohum taslakları merkeze bakan kenarlarda. Sağ alt köşede 0,2 milimetrelik siyah ölçek çubuğu.",
    },
    url: "https://commons.wikimedia.org/wiki/File:Lilium_ovary.jpg",
    credit: "Jon Houseman · Wikimedia Commons · 918 px WebP",
    licence: { label: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/" },
  }],
  [tigerLilyTitle, {
    figure: {
      kind: "image", title: tigerLilyTitle, src: tigerPhoto, width: 1049, height: 800,
      assetSHA256: "a9e335e807d19efad22e0b412acf79f2218e5c9649c9a34aa32506f8b895d407",
      alt: "Kaplan zambağının turuncu benekli örtü parçaları dışa kıvrılıyor. Uzun sapçıkların uçlarında koyu kırmızı başçıklar sarkıyor.",
    },
    url: "https://commons.wikimedia.org/wiki/File:Lilium_lancifolium_(8065551681).jpg",
    credit: "Bernard Spragg · Wikimedia Commons · 1049 px WebP",
    licence: { label: "CC0 1.0", url: "https://creativecommons.org/publicdomain/zero/1.0/" },
  }],
  [maleKiwiTitle, {
    figure: {
      kind: "image", title: maleKiwiTitle, src: malePhoto, width: 1100, height: 792,
      assetSHA256: "83190bbcc868e3b0fc876c27de23b5a84b0080e58e78d0d730edee9f5d9e286d",
      alt: "Erkek kivi çiçekleri. Açık renkli örtü parçalarının ortasında yoğun kümeler halinde sarı başçıklar görülüyor.",
    },
    url: "https://commons.wikimedia.org/wiki/File:Kiwi-maennliche-bluete.jpg",
    credit: "Heiner Otterstedt · Wikimedia Commons · 1100 px WebP",
    licence: { label: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/" },
  }],
  [femaleKiwiTitle, {
    figure: {
      kind: "image", title: femaleKiwiTitle, src: femalePhoto, width: 1067, height: 800,
      assetSHA256: "ace09c5d1a979a8edb31978d2c9f6e1065b087d3eb47a8295875a4a8937681d5",
      alt: "Dişi kivi çiçeğinin yakın görünümü. Merkezden açık renkli ince dişicik boruları ve uçları dışa doğru uzanıyor. Çevrelerinde sarımsı başçıklar var.",
    },
    url: "https://commons.wikimedia.org/wiki/File:Kiwi_Female_flower01.jpg",
    credit: "Apple2000 · Wikimedia Commons · 1067 px WebP",
    licence: { label: "CC BY 3.0", url: "https://creativecommons.org/licenses/by/3.0/" },
  }],
]);
