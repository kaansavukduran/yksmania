import asset from "../../assets/acoustic-guitar-playing-nataev.jpg";
import { playedGuitarPhotoTitle } from "../guitarStringObservation";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

const figure = {
  kind: "image",
  title: playedGuitarPhotoTitle,
  alt: "Akustik gitarın ses deliği yanında bir el tellerin üzerinde. Öteki el gitarın sapında bir perdeye basıyor.",
  src: asset,
  width: 800,
  height: 450,
  assetSHA256: "13453b26f755fbc912bf68d11af2c0d0f2c2027a42a142a96cb8818236f2105b",
} satisfies SourceQuestionFigureSpec;

export const playedGuitarPhoto = {
  figure,
  url: "https://commons.wikimedia.org/w/index.php?title=File:Close_up_of_an_acoustic_guitar_being_played.jpg&oldid=1304294315",
  credit: "Nataev · Wikimedia Commons · Yeniden boyutlandırıldı",
  licence: { label: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/" },
};
