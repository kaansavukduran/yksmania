import leafcutter from "../../assets/strength-leafcutter-ant.jpg";
import sultanKosen from "../../assets/strength-sultan-kosen.jpg";
import { antLoadTitle, heightObservationTitle } from "../mebiSupportScaling";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

const sources: {
  figure: Extract<SourceQuestionFigureSpec, { kind: "image" }>;
  url: string;
  credit: string;
  licence: { label: string; url: string };
}[] = [
  {
    figure: {
      kind: "image", title: antLoadTitle, src: leafcutter, width: 606, height: 768,
      assetSHA256: "9ed3a07250a1abe68cbe9369da73210e466d1d1940cba9f2ccfe9e3484db0bad",
      alt: "Yerde yürüyen küçük karınca, gövdesinden uzun yeşil bir yaprak parçasını dik tutuyor.",
    },
    url: "https://commons.wikimedia.org/wiki/File:Leafcutter_ant_carrying_leaf.jpg",
    credit: "Alex Wild · Wikimedia Commons · özgün JPEG",
    licence: { label: "CC0 1.0", url: "https://creativecommons.org/publicdomain/zero/1.0/" },
  },
  {
    figure: {
      kind: "image", title: heightObservationTitle, src: sultanKosen, width: 960, height: 1206,
      assetSHA256: "9f0eee7dfcce079bf430520f8db430e10cdb674ff143fa21559d600bf889f741",
      alt: "Sultan Kösen 2009’daki etkinlikte mavi bir atkıyla ayakta duruyor; arkasında o dönemdeki 2,465 m kaydı görünüyor.",
    },
    url: "https://commons.wikimedia.org/wiki/File:Sultan_K%C3%B6sen,_Fingerprint_2009_(cropped).jpg",
    credit: "Helgi Halldórsson · Wikimedia Commons · kırpılmış kaydın 960 px sürümü",
    licence: { label: "CC BY-SA 2.0", url: "https://creativecommons.org/licenses/by-sa/2.0/" },
  },
];

export const supportScalingPhotos = new Map(sources.map(source => [source.figure.title, source]));
