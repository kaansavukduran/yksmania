import greenhouse from "../../assets/greenhouse-grow-lights-cc0.webp";
import { greenhousePhotoTitle } from "../greenhouseLight";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

const figure: Extract<SourceQuestionFigureSpec, { kind: "image" }> = {
  kind: "image",
  src: greenhouse,
  title: greenhousePhotoTitle,
  width: 960,
  height: 578,
  assetSHA256: "1dc9aaae243bb283ec75282d1c149c16920ec3a3b5a794f580c37af39df856cf",
  alt: "Karanlık bir sera içinde, aydınlık bir tezgâh üzerinde sıralanan saksılar ve ışık alan yapraklar.",
};

export const greenhouseObservationPhotos = new Map([[greenhousePhotoTitle, {
  figure,
  url: "https://commons.wikimedia.org/wiki/File:Illuminated_plants_at_the_Quebec_Botanical_Garden_nursery.jpg",
  credit: "Wilfredor · Wikimedia Commons",
  licence: { label: "CC0 1.0", url: "https://creativecommons.org/publicdomain/zero/1.0/" },
}]]);
