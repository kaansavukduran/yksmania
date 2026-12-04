import photo from "../../assets/pasadena-base-isolator-2006.jpg";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";
import { baseIsolationPhotoTitle } from "../mebiBaseIsolation";

const figure: Extract<SourceQuestionFigureSpec, { kind: "image" }> = {
  kind: "image",
  title: baseIsolationPhotoTitle,
  src: photo,
  width: 1600,
  height: 1200,
  assetSHA256: "470cc9a2ce0becbe2a1c07fc407c0570342041748b5f19ff12a81b526b4d1173",
  alt: "Pasadena Belediye Binasının temelinde, mavi çelik plakaların arasında koyu renkli silindir biçiminde bir sismik izolatör.",
};

export const baseIsolationPhotos = new Map([[
  baseIsolationPhotoTitle,
  {
    figure,
    url: "https://commons.wikimedia.org/wiki/File:Base_isolator_beneath_the_Pasadena,_California,_City_Hall.jpg",
    credit: "Keithalanporter · Wikimedia Commons · Özgün JPEG",
    licence: { label: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/" },
  },
]]);
