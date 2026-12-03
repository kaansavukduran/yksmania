import wheat from "../../assets/wheat-stem-cc-by-sa.webp";
import daisy from "../../assets/daisy-stem-cc-by-sa.webp";
import apple from "../../assets/apple-branch-cc-by-sa.webp";
import potato from "../../assets/potato-stolon-cc-by-sa.webp";
import { appleStemTitle, daisyStemTitle, potatoStemTitle, wheatStemTitle } from "../stemHabitEvidence";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

type StemObservation = {
  url: string;
  author: string;
  licenceVersion: string;
  figure: Extract<SourceQuestionFigureSpec, { kind: "image" }>;
};

const observations: StemObservation[] = [
  {
    url: "https://commons.wikimedia.org/wiki/File:Structure_of_a_winter_wheat_plant_-_geograph.org.uk_-_2944892.jpg",
    author: "Michael Trolove", licenceVersion: "2.0",
    figure: {
      kind: "image", src: wheat, width: 585, height: 780, title: wheatStemTitle,
      assetSHA256: "2682bc4f4373c008d1b2a4e184efd9494f4e3bc26dae1110cd8f76c9f094a0d6",
      alt: "Toprak üstünde aşağıdan yukarı uzanan ince yeşil buğday sürgünleri ve eksenden yanlara ayrılan uzun dar yapraklar görülür.",
    },
  },
  {
    url: "https://commons.wikimedia.org/wiki/File:Bellis_perennis_full_plant.jpg",
    author: "de Grand-Duc", licenceVersion: "3.0",
    figure: {
      kind: "image", src: daisy, width: 780, height: 520, title: daisyStemTitle,
      assetSHA256: "aac6b6b42c1f820e3eca423502d9b941aa8f5fd6fc16aa989df6babc25b2c790",
      alt: "Bütün papatyada ince kahverengi kökler sağdaki tabana bağlıdır. Yeşil yaprakların arasından çıkan ince sapların uçlarında beyaz çiçek başları görülür.",
    },
  },
  {
    url: "https://commons.wikimedia.org/wiki/File:Apple_tree_trunk_and_boughs_Gibberd_Garden_Harlow_Essex_England_01.jpg",
    author: "Acabashi", licenceVersion: "4.0",
    figure: {
      kind: "image", src: apple, width: 780, height: 520, title: appleStemTitle,
      assetSHA256: "81d244cfc6157e70381d396bfacfa5c85ac51dc726aec8068ac71ae017d1167e",
      alt: "Elma ağacının kalın ve kabuklu gövdesi çatallanır. Ana dallar dışa ve yukarı uzanarak daha küçük dallara ayrılır.",
    },
  },
  {
    url: "https://commons.wikimedia.org/wiki/File:Solanum_tuberosum_15-p.bot-solana.tuber-26.jpg",
    author: "Gilles Ayotte", licenceVersion: "4.0",
    figure: {
      kind: "image", src: potato, width: 780, height: 585, title: potatoStemTitle,
      assetSHA256: "1cf6e8bf8e36c737dbd334c517f7442a49f3ef758467345ddd45f9ea2f767d19",
      alt: "Bir patates bitkisinin yer altı bölümünde ince açık renkli uzantılar ve oval yumrular vardır. Sağdaki oval yumru ince yer altı gövdesine bağlanır.",
    },
  },
];

export const stemHabitPhotos = new Map(observations.map(({ figure, url, author, licenceVersion }) => [figure.title, {
  figure, url,
  credit: `${author} · 780 px WebP`,
  licence: { label: `CC BY-SA ${licenceVersion}`, url: `https://creativecommons.org/licenses/by-sa/${licenceVersion}/` },
}]));
