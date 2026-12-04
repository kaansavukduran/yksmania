import tissue from "../../assets/reproduction-adult-testis-cc-by-sa.webp";
import { testisTissueTitle } from "../testisObservation";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

const figure: Extract<SourceQuestionFigureSpec, { kind: "image" }> = {
  kind: "image", title: testisTissueTitle, src: tissue, width: 800, height: 698,
  assetSHA256: "afea886ece20992497079fc436c95a2ea9b86fc47d4466160d54062ff6cf65e3",
  alt: "Yetişkin insan testisi kesitinde çok sayıda yuvarlak ve oval tüpçük. Açık renkli lümen çevresinde koyu renkli hücre tabakaları, tüpçüklerin arasında da pembe bağ doku görülüyor.",
};

export const testisTissuePhoto = {
  figure,
  url: "https://commons.wikimedia.org/wiki/File:Testis.jpg",
  credit: "Dimitar Mitev (Димитър Митев) · Wikimedia Commons · 800 px WebP",
  licence: { label: "CC BY-SA 3.0", url: "https://creativecommons.org/licenses/by-sa/3.0/" },
};
