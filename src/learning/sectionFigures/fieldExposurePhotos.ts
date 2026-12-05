import transmission from "../../assets/electric-transmission-cc0.jpg";
import transformer from "../../assets/substation-transformer-cc0.jpg";
import { fieldExposurePhotoLicence, substationPhotoTitle, substationPhotoURL, transmissionPhotoTitle, transmissionPhotoURL } from "../fieldExposureEvidence";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

const transmissionPhoto = {
  kind: "image",
  title: transmissionPhotoTitle,
  alt: "Gökyüzüne uzanan metal direkler ve direkler arasında taşınan birden çok hat. Ön planda ağaçlar var.",
  src: transmission,
  width: 960,
  height: 640,
  assetSHA256: "55053d7f8516cf12537514082488f74d33c7e8207b9d81268d835a29c6e48b20",
} satisfies SourceQuestionFigureSpec;

const transformerPhoto = {
  kind: "image",
  title: substationPhotoTitle,
  alt: "Açık hava trafo merkezinde önde metal soğutma yüzeyli güç transformatörü, arkasında izolatörler ve bağlantılar.",
  src: transformer,
  width: 960,
  height: 693,
  assetSHA256: "773d2e478c50c78031a1dcdaf38b95a3fabff8f5958b884e68dc205566726441",
} satisfies SourceQuestionFigureSpec;

const licence = { label: "CC0 1.0", url: fieldExposurePhotoLicence };
export const fieldExposurePhotos = new Map([
  [transmissionPhotoTitle, {
    figure: transmissionPhoto, url: transmissionPhotoURL, credit: "Foto3821 · Wikimedia Commons · 960 px", licence,
  }],
  [substationPhotoTitle, {
    figure: transformerPhoto, url: substationPhotoURL, credit: "Wikideas1 · Wikimedia Commons · 960 px", licence,
  }],
]);
