import asset from "../../assets/open-microwave-michalpl.jpg";
import { microwaveOvenPhotoTitle } from "../mebiMicrowaveOven";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

const figure = {
  kind: "image",
  title: microwaveOvenPhotoTitle,
  alt: "Beyaz mikrodalga fırının kapısı açık. Kapı penceresinde delikli metal ağ ve iç boşluğun tabanı görünüyor.",
  src: asset,
  width: 800,
  height: 600,
  assetSHA256: "6d7ffb3033faf78e849d5c86bb99984aec639b05ef36ea91635115a7c3011254",
} satisfies SourceQuestionFigureSpec;

export const microwaveOvenPhoto = {
  figure,
  url: "https://commons.wikimedia.org/w/index.php?title=File:Open_microwave_oven.jpg&oldid=1307849751",
  credit: "MichalPL · Wikimedia Commons · Yeniden boyutlandırıldı",
  licence: { label: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/" },
};
