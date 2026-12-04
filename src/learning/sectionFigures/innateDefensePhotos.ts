import naturalKillerCellPhoto from "../../assets/natural-killer-cell-niaid-29120480442.jpg";
import { nkCellImageTitle } from "../innateDefenseEvidence";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

const figure: Extract<SourceQuestionFigureSpec, { kind: "image" }> = {
  kind: "image",
  title: nkCellImageTitle,
  src: naturalKillerCellPhoto,
  width: 2560,
  height: 1920,
  assetSHA256:
    "6184d883445e061e09535ac7b1ef34600258f5c3482d64d7e201a7a64bfef52b",
  alt: "Siyah zeminde yeşil renklendirilmiş tek insan NK hücresi. Yüzeyindeki ince çıkıntılar taramalı elektron mikroskobuyla görülüyor.",
};

export const innateDefensePhotos = new Map([
  [
    nkCellImageTitle,
    {
      figure,
      url: "https://commons.wikimedia.org/wiki/File:Human_Natural_Killer_Cell_(29120480442).jpg",
      credit: "NIAID · İnsan doğal öldürücü hücresi",
      licence: {
        label: "CC BY 2.0",
        url: "https://creativecommons.org/licenses/by/2.0/",
      },
    },
  ],
]);
