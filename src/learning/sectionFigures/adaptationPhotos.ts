import aloe from "../../assets/adaptation-aloe-leaves-cc-by-sa.webp";
import chameleon from "../../assets/adaptation-chameleon-response-cc-by.webp";
import waterLily from "../../assets/adaptation-water-lily-leaves-cc-by-sa.webp";
import { aloeWaterStorageTitle, chameleonResponseTitle, waterLilyLeafTitle } from "../adaptationObservations";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

type Photo = {
  figure: Extract<SourceQuestionFigureSpec, { kind: "image" }>;
  url: string;
  credit: string;
  licence: { label: string; url: string };
};

export const adaptationPhotos = new Map<string, Photo>([
  [chameleonResponseTitle, {
    figure: {
      kind: "image", title: chameleonResponseTitle, src: chameleon, width: 946, height: 516,
      assetSHA256: "0578ac0a893c93aafbf6ed221b3a46e0b78c70047421a49364f0369c889789f6",
      alt: "İki sıra. Her sırada aynı panter bukalemunu solda yeşil ve mavi renkleriyle, sosyal uyarandan sonra sağda sarı ve turuncu ağırlıklı renkleriyle görünüyor.",
    },
    url: "https://www.nature.com/articles/ncomms7368/figures/1",
    credit: "Teyssier ve ark. · Nature Communications (2015) · Şekil 1A, kırpılmış WebP",
    licence: { label: "CC BY 4.0", url: "https://creativecommons.org/licenses/by/4.0/" },
  }],
  [waterLilyLeafTitle, {
    figure: {
      kind: "image", title: waterLilyLeafTitle, src: waterLily, width: 1050, height: 788,
      assetSHA256: "e94552ac52cd7449676278461f00a66364c4b5a5afe44942b56411a8c141c5e3",
      alt: "Göletin yüzeyinde farklı büyüklükte yuvarlağa yakın nilüfer yaprakları. Üst yüzeyleri havayla temas ediyor.",
    },
    url: "https://commons.wikimedia.org/wiki/File:Water_lily_leafs_on_pond.jpg",
    credit: "MargaritaRouki · Wikimedia Commons · 1.050 px WebP",
    licence: { label: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/" },
  }],
  [aloeWaterStorageTitle, {
    figure: {
      kind: "image", title: aloeWaterStorageTitle, src: aloe, width: 1050, height: 590,
      assetSHA256: "e516e3c646a2af98d51249507bd18b80fca65180b00d0af1919c3f33ea714c79",
      alt: "Aloe bitkisinin merkezinden çıkan, uçları sivri kalın yeşil yapraklar.",
    },
    url: "https://commons.wikimedia.org/wiki/File:Aloe_Vera_plant.jpg",
    credit: "Mokkie · Wikimedia Commons · 1.050 px WebP",
    licence: { label: "CC BY-SA 3.0", url: "https://creativecommons.org/licenses/by-sa/3.0/" },
  }],
]);
