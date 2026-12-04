import nurseShark from "../../assets/ecology-nurse-shark-remoras-cc-by-sa.webp";
import { remoraObservationTitle } from "../communityHostEvidence";
import anemone from "../../assets/ecology-clownfish-anemone-pd.webp";
import lichen from "../../assets/ecology-yellow-lichen-cc-by-sa.webp";
import { anemoneObservationTitle, lichenObservationTitle } from "../communitySymbiosisEvidence";
import { cloverNodulesTitle } from "../rootMineralEvidence";
import { rootAllyPhotos } from "./rootAllyPhotos";
import bee from "../../assets/ecology-cistus-honeybee-cc-by-sa.webp";
import buffalo from "../../assets/ecology-water-buffalo-cc-by-sa.webp";
import { beeFlowerTitle, buffaloPastureTitle } from "../communityMutualismEvidence";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

type Photo = {
  figure: Extract<SourceQuestionFigureSpec, { kind: "image" }>;
  url: string;
  credit: string;
  licence: { label: string; url: string };
};

export const communityMutualismPhotos = new Map<string, Photo>([
  ...[...rootAllyPhotos].filter(([title]) => title === cloverNodulesTitle),
  [buffaloPastureTitle, {
    figure: {
      kind: "image", title: buffaloPastureTitle, src: buffalo, width: 1050, height: 788,
      assetSHA256: "9e786bf05d3aaf3c8625392f57321404102fa4753a94a5d128f656260098bba6",
      alt: "Koyu renkli bir manda kısa çimenlerle kaplı arazide ayakta duruyor. Toynakları yerde, açık renkli boynuzları iki yana uzanıyor.",
    },
    url: "https://commons.wikimedia.org/wiki/File:Bubalus_bubalis_-_Water_buffalo_06.jpg",
    credit: "Zeynel Cebeci · Wikimedia Commons · 1.050 px WebP",
    licence: { label: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/" },
  }],
  [beeFlowerTitle, {
    figure: {
      kind: "image", title: beeFlowerTitle, src: bee, width: 1050, height: 706,
      assetSHA256: "feb08467402c5b284e1499ecb989b56aafbc0c563ebaed5fc6459ea58188827e",
      alt: "Pembe laden çiçeğinin sarı başçıkları arasında bir bal arısı. Arının arka bacağında turuncu polen yükü görünür.",
    },
    url: "https://commons.wikimedia.org/wiki/File:Apis_mellifera_and_pollen.JPG",
    credit: "François Mignard · Wikimedia Commons · 1.050 px WebP",
    licence: { label: "CC BY-SA 3.0", url: "https://creativecommons.org/licenses/by-sa/3.0/" },
  }],
  [lichenObservationTitle, {
    figure: {
      kind: "image", title: lichenObservationTitle, src: lichen, width: 1050, height: 695,
      assetSHA256: "fbf0cd5faee89f2883692febb40bbd23cbd46d37c36b336bc3f42c171f66a5bf",
      alt: "Koyu renkli ince bir dalın yüzeyine yayılmış, düzensiz kenarlı birkaç sarı liken parçası.",
    },
    url: "https://commons.wikimedia.org/wiki/Special:Redirect/page/19931538",
    credit: "Norbert Nagel · Wikimedia Commons · 1.050 px WebP",
    licence: { label: "CC BY-SA 3.0", url: "https://creativecommons.org/licenses/by-sa/3.0/" },
  }],
  [anemoneObservationTitle, {
    figure: {
      kind: "image", title: anemoneObservationTitle, src: anemone, width: 1050, height: 788,
      assetSHA256: "0caead51f67fbc76dfbd63f679a60953065eeda8fcba73bf4cec353acad24abf",
      alt: "Turuncu ve beyaz çizgili balıklar, yeşilimsi mavi tüp biçimindeki anemon dokunaçlarının arasında duruyor.",
    },
    url: "https://commons.wikimedia.org/wiki/File:Common_clownfish.jpg",
    credit: "Jan Derk · Wikimedia Commons · 1.050 px WebP",
    licence: { label: "Kamu malı", url: "https://commons.wikimedia.org/wiki/File:Common_clownfish.jpg#Licensing" },
  }],
  [remoraObservationTitle, {
    figure: {
      kind: "image", title: remoraObservationTitle, src: nurseShark, width: 800, height: 553,
      assetSHA256: "f670937851ce32e0c952a0a8d58c53b0b13d0368bed039a21ef93d5ea546fb3b",
      alt: "Kumlu deniz tabanına yakın duran geniş, gri köpek balığının sırtı boyunca daha küçük, ince remoralar görülüyor.",
    },
    url: "https://commons.wikimedia.org/wiki/File:Nurse_shark_with_remoras.jpg",
    credit: "Duncan Wright · Wikimedia Commons · 800 px WebP",
    licence: { label: "CC BY-SA 3.0", url: "https://creativecommons.org/licenses/by-sa/3.0/" },
  }],
]);
