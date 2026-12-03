import mustardFlowers from "../../assets/mustard-flowers-photoperiod-cc-by-sa.webp";
import mustardSeedling from "../../assets/mustard-seedling-photoperiod-cc-by-sa.webp";
import strawberryFlowers from "../../assets/strawberry-flowers-photoperiod-cc-by-sa.webp";
import strawberryLeaves from "../../assets/strawberry-leaves-photoperiod-cc-by-sa.webp";
import { mustardFlowersTitle, mustardSeedlingTitle, strawberryFlowersTitle, strawberryLeavesTitle } from "../photoperiodObservationEvidence";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

type Photo = {
  figure: Extract<SourceQuestionFigureSpec, { kind: "image" }>;
  url: string;
  credit: string;
  licence: { label: string; url: string };
};
const sa3 = { label: "CC BY-SA 3.0", url: "https://creativecommons.org/licenses/by-sa/3.0/" };
const sa4 = { label: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/" };

export const photoperiodObservationPhotos = new Map<string, Photo>([
  [strawberryLeavesTitle, {
    figure: {
      kind: "image", src: strawberryLeaves, title: strawberryLeavesTitle, width: 900, height: 768,
      assetSHA256: "d133f5b7154092de84e720a71e872892ce0b079e6e6701220a1dfc47708cb811",
      alt: "Bahçe çileğinin üç yaprakçıktan oluşan, tırtıklı, yeşil yaprakları. Bu karede çiçek görünmüyor.",
    },
    url: "https://commons.wikimedia.org/wiki/File:Leaves_of_Fragaria_%C3%97_ananassa.JPG",
    credit: "Alpsdake · Wikimedia Commons · 900 px WebP", licence: sa3,
  }],
  [strawberryFlowersTitle, {
    figure: {
      kind: "image", src: strawberryFlowers, title: strawberryFlowersTitle, width: 900, height: 844,
      assetSHA256: "10f005c3dbcf2449a7f30e7dfd079248d31e90db4826eb4f70cfdc018ca75fc0",
      alt: "Tırtıklı çilek yapraklarının arasında sarı merkezli iki açık beyaz çiçek görülüyor.",
    },
    url: "https://commons.wikimedia.org/wiki/File:Flowers_of_Fragaria_%C3%97_ananassa.JPG",
    credit: "Alpsdake · Wikimedia Commons · 900 px WebP", licence: sa3,
  }],
  [mustardSeedlingTitle, {
    figure: {
      kind: "image", src: mustardSeedling, title: mustardSeedlingTitle, width: 900, height: 675,
      assetSHA256: "456b030e1ce75b3cb59c8270de901be3a33e9496da29b061f7b20621690b878b",
      alt: "Toprak üzerinde beyaz hardal fidesi. İki yuvarlağa yakın çenek ile onlara çapraz duran iki gerçek yaprak görülüyor.",
    },
    url: "https://commons.wikimedia.org/wiki/File:Sinapis_alba_2018-07-22_6920.jpg",
    credit: "Salicyna · Wikimedia Commons · 900 px WebP", licence: sa4,
  }],
  [mustardFlowersTitle, {
    figure: {
      kind: "image", src: mustardFlowers, title: mustardFlowersTitle, width: 900, height: 675,
      assetSHA256: "a45533739d2469f5a137cac7cbf265d1eb19cac59c982ac8c78e832a17919ba7",
      alt: "Beyaz hardalın yeşil saplarının ucunda küçük sarı çiçek kümeleri ve açılmamış tomurcuklar.",
    },
    url: "https://commons.wikimedia.org/wiki/File:Sinapis_alba_of_Farm_Tomita_04.jpg",
    credit: "LR0725 · Wikimedia Commons · 900 px WebP", licence: sa4,
  }],
]);
