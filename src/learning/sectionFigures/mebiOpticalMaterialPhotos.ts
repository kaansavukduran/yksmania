import clearPhoto from "../../assets/optics-clear-glass-reference.jpg";
import frostedPhoto from "../../assets/optics-frosted-window-reference.jpg";
import metalPhoto from "../../assets/optics-opaque-metal-reference.jpg";
import { opticalMaterialPhotoTitles } from "../mebiOpticalMaterials";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

const photos: {
  figure: Extract<SourceQuestionFigureSpec, { kind: "image" }>;
  url: string;
  credit: string;
  licence?: { label: string; url: string };
}[] = [
  {
    figure: {
      kind: "image", title: opticalMaterialPhotoTitles[0], src: clearPhoto, width: 960, height: 638,
      assetSHA256: "dad3b7f122315cc6a0562bf3171d6be71814039ec680ced70e4d247daf1e0efd",
      alt: "Saydam cam levhanın içinden alttaki ahşap yüzeyin çizgileri seçilebiliyor.",
    },
    url: "https://commons.wikimedia.org/wiki/File:Transparent_glass.JPG",
    credit: "Ezhuttukari · Wikimedia Commons · 960 px",
    licence: { label: "CC BY 3.0", url: "https://creativecommons.org/licenses/by/3.0/" },
  },
  {
    figure: {
      kind: "image", title: opticalMaterialPhotoTitles[1], src: frostedPhoto, width: 960, height: 720,
      assetSHA256: "e7d8ae09216c0eee7e4667713a2b3e62222f7d374b02a095e970061f0c39a5cb",
      alt: "Karanlık odadaki buzlu pencereden gün ışığı geliyor. Pencere ardındaki ayrıntılar seçilmiyor.",
    },
    url: "https://commons.wikimedia.org/wiki/File:FrostedGlassWindow.JPG",
    credit: "Öljylautta · Wikimedia Commons · Kamu malı · 960 px",
  },
  {
    figure: {
      kind: "image", title: opticalMaterialPhotoTitles[2], src: metalPhoto, width: 960, height: 720,
      assetSHA256: "cf3ec6b74fe3ce220df79da9f77d45d3d7737890a226057755257a24721c26b0",
      alt: "Gri metal levhanın yüzeyi ışığı yansıtıyor. Siyah zemin yalnız kenarlarda ve iki açık delikte görülüyor.",
    },
    url: "https://commons.wikimedia.org/wiki/File:Metal_plate_(mirror)_(AM_2001.25.52-1).jpg",
    credit: "Auckland Museum Tāmaki Paenga Hira · Brent Mackrell Koleksiyonu · 960 px",
    licence: { label: "CC BY 4.0", url: "https://creativecommons.org/licenses/by/4.0/" },
  },
];

export const opticalMaterialPhotos = new Map(photos.map(photo => [photo.figure.title, photo]));
