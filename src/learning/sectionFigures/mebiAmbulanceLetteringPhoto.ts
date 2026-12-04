import ambulanceSource from "../../assets/optics-ambulance-mirror-lettering.jpg";
import { ambulanceLetteringPhotoTitle } from "../mebiAmbulanceLettering";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

const figure: Extract<SourceQuestionFigureSpec, { kind: "image" }> = {
  kind: "image",
  title: ambulanceLetteringPhotoTitle,
  src: ambulanceSource,
  width: 614,
  height: 476,
  assetSHA256: "ff847b0e9d97ee6c1248e85f755abe72cb3cfc4ea0c658d6f59cf4bc92103d4a",
  alt: "İki karede aynı ambulansın sarı ön kısmı var. Üstte yeşil yazı harf şekilleriyle birlikte tersten. Altta yatay yansıma ile AMBULANCE okunuyor.",
};

export const ambulanceLetteringPhoto = {
  figure,
  url: "https://commons.wikimedia.org/wiki/File:Reversed_vs_horizontally_flipped_AMBULANCE.jpg",
  credit: "Ingy The Wingy · EPO · Giorgi Balakhadze · Wikimedia Commons",
  licence: { label: "CC BY-SA 2.0", url: "https://creativecommons.org/licenses/by-sa/2.0/" },
};
