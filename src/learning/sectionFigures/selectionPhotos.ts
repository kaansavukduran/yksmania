import collie from "../../assets/selection-herding-dog-cc-by.webp";
import kohlrabi from "../../assets/selection-kohlrabi-stem-cc-by-sa.webp";
import pointer from "../../assets/selection-pointing-dog-cc-by-sa.webp";
import race from "../../assets/selection-race-horses-cc-by.webp";
import { herdingDogTitle, kohlrabiStemTitle, pointingDogTitle, thoroughbredRaceTitle } from "../selectionObservations";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

type Photo = {
  figure: Extract<SourceQuestionFigureSpec, { kind: "image" }>;
  url: string;
  credit: string;
  licence: { label: string; url: string };
};
const attribution2 = { label: "CC BY 2.0", url: "https://creativecommons.org/licenses/by/2.0/" };

export const selectionPhotos = new Map<string, Photo>([
  [kohlrabiStemTitle, {
    figure: {
      kind: "image", title: kohlrabiStemTitle, src: kohlrabi, width: 1050, height: 886,
      assetSHA256: "da7cd18459cd9d71dd7c6472f046dfb3ab089deb24fe71d24767c325eb3829fb",
      alt: "Saksı toprağının üstünde yuvarlak mor alabaş gövdesi. Üstünden ve yanlarından çıkan yaprak sapları yeşil yapraklara uzanıyor.",
    },
    url: "https://commons.wikimedia.org/wiki/File:Kohlrabi.jpg",
    credit: "Ross Burgess · Wikimedia Commons · 1.050 px WebP",
    licence: { label: "CC BY-SA 3.0", url: "https://creativecommons.org/licenses/by-sa/3.0/" },
  }],
  [herdingDogTitle, {
    figure: {
      kind: "image", title: herdingDogTitle, src: collie, width: 1024, height: 684,
      assetSHA256: "82e080555763aa47c31cff2a68ea2f1acd0d4ee1064fe34550e6a490881c72b9",
      alt: "Çimenlik alanda üç koyun birlikte duruyor. Sol arkada sürüyü yönlendiren Border Collie’nin başı görülüyor.",
    },
    url: "https://commons.wikimedia.org/wiki/File:Border_Collie_herding_sheep.jpg",
    credit: "mozzercork · Wikimedia Commons · 1.024 px WebP",
    licence: attribution2,
  }],
  [pointingDogTitle, {
    figure: {
      kind: "image", title: pointingDogTitle, src: pointer, width: 852, height: 950,
      assetSHA256: "4957f96bdf8f86aa384e65b5dea5af1747dfdcf7f14c9c8641e82bca7a90a9f2",
      alt: "Kıyıda ayakta duran kısa tüylü kahverengi köpek. Uzun bacakları, sarkık kulakları ve yana dönük başı görülüyor.",
    },
    url: "https://commons.wikimedia.org/wiki/File:German_shorthaired_pointer.jpg",
    credit: "Bea&Sparky · Wikimedia Commons · 950 px WebP",
    licence: { label: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/" },
  }],
  [thoroughbredRaceTitle, {
    figure: {
      kind: "image", title: thoroughbredRaceTitle, src: race, width: 1050, height: 757,
      assetSHA256: "610c0139f25a6008096621b5cac10c358e2a2a2dd462f7965a520e53e712e4a5",
      alt: "Yarış pistinde yan yana koşan üç at ve binicileri. Atların üzerindeki koşu numaraları ayrı renklerle gösterilmiş.",
    },
    url: "https://commons.wikimedia.org/wiki/File:Thoroughbred_Horse_Race_(3445325751).jpg",
    credit: "Rennett Stowe · Wikimedia Commons · 1.050 px WebP",
    licence: attribution2,
  }],
]);
