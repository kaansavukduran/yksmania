import cloverNodules from "../../assets/clover-nodules-cc-by-sa.webp";
import spruceMycorrhiza from "../../assets/spruce-mycorrhiza-cc-by-sa.webp";
import { cloverNodulesTitle, spruceMycorrhizaTitle } from "../rootMineralEvidence";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

type RootAllyPhoto = {
  figure: Extract<SourceQuestionFigureSpec, { kind: "image" }>;
  url: string;
  credit: string;
  licence: { label: string; url: string };
};

export const rootAllyPhotos = new Map<string, RootAllyPhoto>([
  [spruceMycorrhizaTitle, {
    figure: {
      kind: "image", src: spruceMycorrhiza, title: spruceMycorrhizaTitle, width: 675, height: 900,
      assetSHA256: "0efe6bb1aea3b3839ca6f420c1c1a991ec6d9a19b11c6a06cd08111b1c459086",
      alt: "Beyaz ladin kökleri boyunca kahverengi ince köklerin arasında yayılmış açık renkli mantar ağı görülüyor.",
    },
    url: "https://commons.wikimedia.org/wiki/File:Mycorhizes-02.jpg",
    credit: "Silk666 · Wikimedia Commons · 900 px WebP",
    licence: { label: "CC BY-SA 3.0", url: "https://creativecommons.org/licenses/by-sa/3.0/" },
  }],
  [cloverNodulesTitle, {
    figure: {
      kind: "image", src: cloverNodules, title: cloverNodulesTitle, width: 811, height: 811,
      assetSHA256: "29829b5f0ffb9ab015dd4b0467483f85db798ef8daeca4fe0ec7ffbfd81e64df",
      alt: "Stereoskop görüntüsünde yoncanın ince, açık renkli kökleri üzerinde yuvarlağa yakın, açık sarı nodüller seçiliyor.",
    },
    url: "https://commons.wikimedia.org/wiki/File:Nitrogen_fixing_nodules_in_clover_roots.jpg",
    credit: "Sebas11tian · Wikimedia Commons · WebP dönüşümü",
    licence: { label: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/" },
  }],
]);
