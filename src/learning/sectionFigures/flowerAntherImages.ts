import lilyOrgans from "../../assets/lily-anthers-stigma-cc-by-sa.webp";
import antherSection from "../../assets/lily-anther-section-cc-by-sa.webp";
import { antherSectionTitle, lilyOrgansTitle } from "../flowerAntherEvidence";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

const flower: Extract<SourceQuestionFigureSpec, { kind: "image" }> = {
  kind: "image", title: lilyOrgansTitle, src: lilyOrgans, width: 1000, height: 500,
  assetSHA256: "122d0ad5ce4b00a0e57de4c4eba6edbd7afd1a39c88c40999ac6c0deca9a7c28",
  alt: "Açık renkli bir zambak çiçeğinin yakını. Ortada ucu kırmızı, uzun sarı dişicik borusu. Çevresinde ince sarı sapçıkların üstünde koyu kırmızı, uzun başçıklar.",
};

const section: Extract<SourceQuestionFigureSpec, { kind: "image" }> = {
  kind: "image", title: antherSectionTitle, src: antherSection, width: 885, height: 474,
  assetSHA256: "32bb037d01adede4f51130d142aab3aa5ec5d85fb1aefcadf2e883484eea7b5e",
  alt: "Zambak başçığının enine mikroskop kesiti. Açık renkli orta dokunun iki yanında ikişer kese bölgesi var. Koyu renkli küçük noktalar bu bölgelerdeki polen taneleri.",
};

export const flowerAntherPhotos = new Map([
  [lilyOrgansTitle, {
    figure: flower,
    url: "https://commons.wikimedia.org/wiki/File:Closeup_of_Stamen_and_stigma_of_Lilium_%27Stargazer%27_(the_%27Stargazer_lily%27).jpg",
    credit: "Subhrajyoti07 · Wikimedia Commons · 1000 px WebP",
    licence: { label: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/" },
  }],
  [antherSectionTitle, {
    figure: section,
    url: "https://commons.wikimedia.org/wiki/File:Lilium_mature_anther_XS.jpg",
    credit: "Curtis Clark · Wikimedia Commons · WebP",
    licence: { label: "CC BY-SA 3.0", url: "https://creativecommons.org/licenses/by-sa/3.0/" },
  }],
]);
