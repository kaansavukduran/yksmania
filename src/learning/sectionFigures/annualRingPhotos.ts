import earlywoodImage from "../../assets/wood-earlywood-latewood-pd.webp";
import annualRingsImage from "../../assets/wood-tree-rings-cc-by-sa.webp";
import { annualRingsPhotoTitle, earlywoodPhotoTitle } from "../woodGrowthEvidence";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

const cells = {
  kind: "image",
  title: earlywoodPhotoTitle,
  src: earlywoodImage,
  width: 950,
  height: 760,
  assetSHA256: "3fd0d805f7623d3a241adced06d8732531554b9cd16f84e5601eee5a9be23cfd",
  alt: "Sarıçam odununun mikroskop kesiti. Hücre boşlukları açık alanda geniştir. Üst yarıdan geçen koyu kahverengi şeritte hücre boşlukları dardır.",
} satisfies SourceQuestionFigureSpec;

const rings = {
  kind: "image",
  title: annualRingsPhotoTitle,
  src: annualRingsImage,
  width: 950,
  height: 713,
  assetSHA256: "5051c6a30d8280c526b1077b5d824d3edaa965a3ed841d7b3829224d9d32a9ef",
  alt: "Yatay duran bir ağacın kesilmiş gövde yüzeyi. Merkezden kabuğa doğru açık ve koyu bantlar birbirini izler. Bant aralıkları değişir.",
} satisfies SourceQuestionFigureSpec;

export const annualRingPhotos = new Map([
  [cells.title, {
    figure: cells,
    url: "https://commons.wikimedia.org/wiki/File:Earlywood-latewood_PISY.jpg",
    credit: "Taxelson · 950 px WebP",
    licence: { label: "Kamu malı", url: "https://commons.wikimedia.org/wiki/File:Earlywood-latewood_PISY.jpg#Licensing" },
  }],
  [rings.title, {
    figure: rings,
    url: "https://commons.wikimedia.org/wiki/File:Tree_rings.jpg",
    credit: "Arnold Paul · 950 px WebP",
    licence: { label: "CC BY-SA 2.5", url: "https://creativecommons.org/licenses/by-sa/2.5/" },
  }],
]);
