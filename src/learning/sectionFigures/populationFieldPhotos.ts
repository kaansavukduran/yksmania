import seaStars from "../../assets/ecology-tofino-sea-stars-cc-by-sa.webp";
import wolfPack from "../../assets/ecology-yellowstone-wolf-pack-pd.webp";
import penguins from "../../assets/ecology-king-penguin-colony-cc-by-sa.webp";
import pines from "../../assets/ecology-pine-plantation-cc-by.webp";
import daisies from "../../assets/ecology-daisy-meadow-cc-by-sa.webp";
import cacti from "../../assets/ecology-saguaro-ironwood-pd.webp";
import { shorePopulationTitle, wolfPackTitle } from "../populationDistributionEvidence";
import { cactusSpacingTitle, daisySpacingTitle, penguinSpacingTitle, pineSpacingTitle } from "../populationFieldPatterns";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

type PopulationPhoto = {
  figure: Extract<SourceQuestionFigureSpec, { kind: "image" }>;
  url: string;
  credit: string;
  licence: { label: string; url: string };
};

export const populationFieldPhotos = new Map<string, PopulationPhoto>([
  [shorePopulationTitle, {
    figure: {
      kind: "image", title: shorePopulationTitle, src: seaStars, width: 1050, height: 700,
      assetSHA256: "b2bf97392c635aad9e2886bda94899faf015b2f1665232df0268810763ce5eb3",
      alt: "Tofino’da ıslak kaya üzerinde turuncu ve mor birkaç denizyıldızı, etraflarında yuvarlak yeşil deniz anemonları.",
    },
    url: "https://commons.wikimedia.org/wiki/File:Ochre_sea_stars_(Pisaster_ochraceus)_and_giant_sea_anenomes_(Anthopleura_xanthogrammica)_Tofino.jpg",
    credit: "Charles J. Sharp · Wikimedia Commons · WebP",
    licence: { label: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0" },
  }],
  [wolfPackTitle, {
    figure: {
      kind: "image", title: wolfPackTitle, src: wolfPack, width: 1050, height: 700,
      assetSHA256: "5eea1c09266c5d21e26d08e10559810e47539034138dac1a70773a9346d18780",
      alt: "Kar üzerinde birbirine yakın duran kurtlar havadan görülüyor. Koyu gölgeleri aynı yönde uzanıyor.",
    },
    url: "https://commons.wikimedia.org/wiki/File:Junction_Butte_Pack_photographed_from_a_fixed-wing_during_wolf_study_(49235371881).jpg",
    credit: "Yellowstone National Park · Wikimedia Commons · WebP",
    licence: { label: "Kamu mal\u0131", url: "https://commons.wikimedia.org/wiki/File:Junction_Butte_Pack_photographed_from_a_fixed-wing_during_wolf_study_(49235371881).jpg#Licensing" },
  }],
  [penguinSpacingTitle, {
    figure: {
      kind: "image", title: penguinSpacingTitle, src: penguins, width: 1050, height: 586,
      assetSHA256: "3967d0abe197587156ea925e5e710f5f4efc98d1dfc1617f0d6fcf2300c76de5",
      alt: "Açık alanda bir araya gelmiş çok sayıda kral pengueni. Önde açık göğüslü yetişkinler ve kahverengi yavrular seçiliyor.",
    },
    url: "https://commons.wikimedia.org/wiki/File:King_Penguins_(Aptenodytes_patagonicus)_-_Salisbury_Plains_-_Flickr_-_Gregory_%22Slobirdr%22_Smith.jpg",
    credit: "Gregory \"Slobirdr\" Smith · Wikimedia Commons · WebP",
    licence: { label: "CC BY-SA 2.0", url: "https://creativecommons.org/licenses/by-sa/2.0" },
  }],
  [pineSpacingTitle, {
    figure: {
      kind: "image", title: pineSpacingTitle, src: pines, width: 413, height: 550,
      assetSHA256: "74d9fc5b178fef26ded0e10fe11b08fedd9071eacce8c6425f916e2e497c1fd1",
      alt: "Çamların dikildiği alanda gövdeler boyunca uzanan, benzer aralıklarla açılmış sıralar.",
    },
    url: "https://commons.wikimedia.org/wiki/File:Telegraph_Road_Pine_Plantation_2010.jpg",
    credit: "John Begg · Wikimedia Commons · WebP",
    licence: { label: "CC BY 3.0", url: "https://creativecommons.org/licenses/by/3.0" },
  }],
  [daisySpacingTitle, {
    figure: {
      kind: "image", title: daisySpacingTitle, src: daisies, width: 1050, height: 700,
      assetSHA256: "b15c77e70244d81e0de41be18d080b11102fb432ebff4f1a185d57326b790597",
      alt: "Çimenler arasında farklı yüksekliklerde sarı merkezli beyaz papatya başları.",
    },
    url: "https://commons.wikimedia.org/wiki/File:Meadow_of_Daisies_and_grass.jpg",
    credit: "Matthew Prior · Wikimedia Commons · WebP",
    licence: { label: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0" },
  }],
  [cactusSpacingTitle, {
    figure: {
      kind: "image", title: cactusSpacingTitle, src: cacti, width: 1050, height: 701,
      assetSHA256: "809abc14cee2fc21494363856b75c6c89800c188d50a9e36719a84a472e95bb1",
      alt: "Engebeli geniş alanda, daha kısa bitkilerin arasından yükselen uzun, kolları olan saguaro kaktüsleri.",
    },
    url: "https://commons.wikimedia.org/wiki/File:Saguaro_forest,_Ironwood_Forest_National_Monument.jpg",
    credit: "Photo by Bob Wick, BLM. · Wikimedia Commons · WebP",
    licence: { label: "Kamu mal\u0131", url: "https://commons.wikimedia.org/wiki/File:Saguaro_forest,_Ironwood_Forest_National_Monument.jpg#Licensing" },
  }],
]);
