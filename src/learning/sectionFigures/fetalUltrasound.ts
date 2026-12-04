import ultrasound from "../../assets/reproduction-fetal-ultrasound-cc-by-sa.webp";
import { fetalUltrasoundTitle } from "../earlyDevelopmentTimeline";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

const figure: Extract<SourceQuestionFigureSpec, { kind: "image" }> = {
  kind: "image",
  title: fetalUltrasoundTitle,
  src: ultrasound,
  width: 409,
  height: 407,
  assetSHA256: "ab4201d234abe340ef27a4ce4fe7dbd391253751b5e29d12f06a0b80e602546d",
  alt: "Yaklaşık 12 gebelik haftasında 4D ultrason görüntüsü. Fetüsün başı sağda, kolları ve bacakları gövdeye doğru kıvrılmış görünür.",
};

export const fetalUltrasoundPhotos = new Map([[
  fetalUltrasoundTitle,
  {
    figure,
    url: "https://commons.wikimedia.org/wiki/File:Ecograf%C3%ADa_4D_-_Feto_12semanas_D.jpg",
    credit: "Rizome · Wikimedia Commons · Kaynak pikselleri korunarak WebP",
    licence: { label: "CC BY-SA 3.0", url: "https://creativecommons.org/licenses/by-sa/3.0/" },
  },
]]);
