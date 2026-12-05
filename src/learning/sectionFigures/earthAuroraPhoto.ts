import photo from "../../assets/aurora-saint-lawrence-nasa.jpg";
import { auroraPhotoSource, auroraPhotoTitle, auroraPhotoUsage } from "../earthFieldEvidence";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

const figure = {
  kind: "image",
  title: auroraPhotoTitle,
  alt: "Dünya’nın eğri ufku üstünde ince kırmızı ve daha parlak geniş yeşil kutup ışığı şeritleri. Sağda bir uzay istasyonu parçasının silüeti.",
  src: photo,
  width: 960,
  height: 640,
  assetSHA256: "616cca0f4210173ec066455fa1359cdcd42f78d0f1d7de74d74e100da86c7555",
} satisfies SourceQuestionFigureSpec;

export const earthAuroraPhoto = {
  figure,
  url: auroraPhotoSource,
  credit: "NASA / ISS · ISS072-E-451060 · 4 Ocak 2025",
  licence: { label: "NASA görsel kullanım koşulları", url: auroraPhotoUsage },
};
