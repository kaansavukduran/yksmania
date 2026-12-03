import potatoStarchImage from "../../assets/potato-amyloplasts-cc0.webp";
import angularCollenchymaImage from "../../assets/mentha-angular-collenchyma-cc-by.webp";
import { angularCollenchymaPhotoTitle, potatoStarchPhotoTitle } from "../groundTissueEvidence";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

const starch = {
  kind: "image",
  title: potatoStarchPhotoTitle,
  src: potatoStarchImage,
  width: 712,
  height: 950,
  assetSHA256: "efec5383f435b50e08d6fdb3855e0f780985f69d85ea2a1b5ddbf14a50149e38",
  alt: "Patates yumrusundan iyotla boyanmış mikroskop görüntüsü. Açık mavi dokuda koyu mavi kenarlı, yuvarlak ve oval nişasta taneleri görülür.",
} satisfies SourceQuestionFigureSpec;

const corners = {
  kind: "image",
  title: angularCollenchymaPhotoTitle,
  src: angularCollenchymaImage,
  width: 950,
  height: 713,
  assetSHA256: "15e43758059656d32af6ce74b3987e5ea3e4306b7c26dc171c115c811c426ec4",
  alt: "Nane gövdesinin enine kesiti. Kavisli mor dış kenarın üst yanında küçük çokgen hücrelerin çeperleri, köşelerin birleştiği yerlerde daha geniş görünür.",
} satisfies SourceQuestionFigureSpec;

export const groundTissuePhotos = new Map([
  [starch.title, {
    figure: starch,
    url: "https://commons.wikimedia.org/wiki/File:Potato_amyloplasts_stained_with_Lugol%E2%80%99s_solution.jpg",
    credit: "Aleromjar1403 · 400× özgün fotoğraf, 950 px WebP",
    licence: { label: "CC0 1.0", url: "https://creativecommons.org/publicdomain/zero/1.0/" },
  }],
  [corners.title, {
    figure: corners,
    url: "https://commons.wikimedia.org/wiki/File:Mentha_angular_collenchyma.jpg",
    credit: "Spencer Llerandi · 200× özgün fotoğraf, 950 px WebP",
    licence: { label: "CC BY 4.0", url: "https://creativecommons.org/licenses/by/4.0/" },
  }],
]);
