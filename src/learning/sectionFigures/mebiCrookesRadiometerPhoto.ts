import photo from "../../assets/crookes-radiometer-timeline-2005.jpg";
import { crookesPhotoTitle } from "../mebiCrookesRadiometer";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

const figure: Extract<SourceQuestionFigureSpec, { kind: "image" }> = {
  kind: "image",
  title: crookesPhotoTitle,
  src: photo,
  width: 404,
  height: 526,
  assetSHA256: "cbb16e7297ca3c661f59aef2d23858e968d2cc2fe6a7f053fa273530717c7bb1",
  alt: "Cam haznede ince bir milin etrafındaki radyometre kanatları. Bir kanadın açık, diğer kanatların koyu görünen yüzleri seçiliyor.",
};

export const crookesPhotos = new Map([[
  crookesPhotoTitle,
  {
    figure,
    url: "https://commons.wikimedia.org/wiki/File:Crookes_radiometer.jpg",
    credit: "Timeline · Wikimedia Commons · Özgün JPEG",
    licence: { label: "CC BY-SA 3.0", url: "https://creativecommons.org/licenses/by-sa/3.0/" },
  },
]]);
