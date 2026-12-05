import chickenPhoto from "../../assets/chicken-ground-contact.jpg";
import mallardPhoto from "../../assets/mallard-webbed-feet.jpg";
import { pressureFeetPhotos as meta } from "../footPressure";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

const mallard = {
  ...meta.mallard,
  figure: {
    kind: "image",
    title: meta.mallard.title,
    alt: "Taşlık kıyıda yan yana iki yeşilbaş ördek. Sağdaki ördeğin turuncu ayak parmakları arasında geniş perdeler seçiliyor.",
    src: mallardPhoto,
    width: 800,
    height: 800,
    assetSHA256: "de1a64b9aac845ab0abac21fd0d95e9683af0a913df162c7214e32850f05a260",
  } satisfies SourceQuestionFigureSpec,
};
const chicken = {
  ...meta.chicken,
  figure: {
    kind: "image",
    title: meta.chicken.title,
    alt: "Koyu tüylü bir tavuğun kuru zemin üzerindeki ayakları. Öndeki ayakta zemine doğru uzanan ince, ayrı parmaklar görülüyor.",
    src: chickenPhoto,
    width: 533,
    height: 800,
    assetSHA256: "fc5a51509af99f2df62130cd3036e38d53d450129e7d42b26b0d33ef760e2352",
  } satisfies SourceQuestionFigureSpec,
};

export const pressureFeetPhotos = new Map<string, typeof mallard | typeof chicken>([
  [mallard.title, mallard],
  [chicken.title, chicken],
]);
