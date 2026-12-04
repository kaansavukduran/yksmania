import orbitalWater from "../../assets/surface-nasa-iss-drop.jpg";
import paperclip from "../../assets/surface-kaldari-paperclip.jpg";
import { orbitalWaterTitle, paperclipPhotoTitle } from "../mebiSurfaceObservation";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

const observations: {
  figure: Extract<SourceQuestionFigureSpec, { kind: "image" }>;
  url: string;
  credit: string;
  licence: { label: string; url: string };
}[] = [
  {
    figure: {
      kind: "image", title: orbitalWaterTitle, src: orbitalWater, width: 600, height: 900,
      assetSHA256: "9dd672e889301ad20dff76c4473ae68955fea378a50fd65e15c9cadc46cff1f4",
      alt: "Uluslararası Uzay İstasyonu’nda Nicole Mann’ın önünde yaklaşık küre biçimli serbest bir su damlası bulunuyor. Yüzü su damlasının içinde ters görünüyor.",
    },
    url: "https://www.nasa.gov/image-article/astronaut-nicole-manns-image-refracts-through-sphere-of-water/",
    credit: "NASA · ISS068-E-051522 · 600 px NASA sürümü",
    licence: { label: "NASA görsel kullanım bilgisi", url: "https://www.nasa.gov/nasa-brand-center/images-and-media/" },
  },
  {
    figure: {
      kind: "image", title: paperclipPhotoTitle, src: paperclip, width: 960, height: 640,
      assetSHA256: "14d92e5ad4be81d777070e7c9ab7383a66c1887a4415504cc0b737635d9769dc",
      alt: "Cam kapta su yüzeyindeki gümüş renkli metal ataşın çevresinde su yüzeyi çukurlaşıyor.",
    },
    url: "https://commons.wikimedia.org/wiki/File:Water_surface_tension_1.jpg",
    credit: "Kaldari · Wikimedia Commons · 960 px sürüm",
    licence: { label: "Kamu malı", url: "https://commons.wikimedia.org/wiki/File:Water_surface_tension_1.jpg#Licensing" },
  },
];

export const surfaceObservationPhotos = new Map(observations.map(observation => [observation.figure.title, observation]));
