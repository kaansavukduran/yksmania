import naturalKillerCellPhoto from "../../assets/natural-killer-cell-niaid-29120480442.jpg";
import nkContactPhoto from "../../assets/nk-contact-stinchcombe-2011-cc-by.jpg";
import { nkCellImageTitle, nkContactPhotoTitle } from "../innateDefenseEvidence";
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

const contactFigure: Extract<SourceQuestionFigureSpec, { kind: "image" }> = {
  kind: "image",
  title: nkContactPhotoTitle,
  src: nkContactPhoto,
  width: 600,
  height: 350,
  assetSHA256: "0c3a537002c9f74c080af2775fd5c1d9d93b6905832d4d8b27fb97440278b32f",
  alt: "Altı mikroskop paneli. Sol alttaki d panelinde, NK yazan hücre ile target yazan hedef hücre yan yana temas ediyor.",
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
  [
    nkContactPhotoTitle,
    {
      figure: contactFigure,
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3149597/figure/F1/",
      credit: "Stinchcombe ve ark. · NK hücresi temas kesiti",
      licence: {
        label: "CC BY 2.0",
        url: "https://creativecommons.org/licenses/by/2.0/",
      },
    },
  ],
]);
