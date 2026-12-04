import bee from "../../assets/ecology-cistus-honeybee-cc-by-sa.webp";
import buffalo from "../../assets/ecology-water-buffalo-cc-by-sa.webp";
import { beeFlowerTitle, buffaloPastureTitle } from "../communityMutualismEvidence";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

type Photo = {
  figure: Extract<SourceQuestionFigureSpec, { kind: "image" }>;
  url: string;
  credit: string;
  licence: { label: string; url: string };
};

export const communityMutualismPhotos = new Map<string, Photo>([
  [buffaloPastureTitle, {
    figure: {
      kind: "image", title: buffaloPastureTitle, src: buffalo, width: 1050, height: 788,
      assetSHA256: "9e786bf05d3aaf3c8625392f57321404102fa4753a94a5d128f656260098bba6",
      alt: "Koyu renkli bir manda kısa çimenlerle kaplı arazide ayakta duruyor. Toynakları yerde, açık renkli boynuzları iki yana uzanıyor.",
    },
    url: "https://commons.wikimedia.org/wiki/File:Bubalus_bubalis_-_Water_buffalo_06.jpg",
    credit: "Zeynel Cebeci · Wikimedia Commons · 1.050 px WebP",
    licence: { label: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/" },
  }],
  [beeFlowerTitle, {
    figure: {
      kind: "image", title: beeFlowerTitle, src: bee, width: 1050, height: 706,
      assetSHA256: "feb08467402c5b284e1499ecb989b56aafbc0c563ebaed5fc6459ea58188827e",
      alt: "Pembe laden çiçeğinin sarı başçıkları arasında bir bal arısı. Arının arka bacağında turuncu polen yükü görünür.",
    },
    url: "https://commons.wikimedia.org/wiki/File:Apis_mellifera_and_pollen.JPG",
    credit: "François Mignard · Wikimedia Commons · 1.050 px WebP",
    licence: { label: "CC BY-SA 3.0", url: "https://creativecommons.org/licenses/by-sa/3.0/" },
  }],
]);
