import beanSeries from "../../assets/germination-bean-series-cc-by-sa.webp";
import maizeLeaves from "../../assets/germination-maize-leaves-cc-by-sa.webp";
import maizeSheath from "../../assets/germination-maize-sheath-cc-by-sa.webp";
import peaFourteen from "../../assets/germination-pea-fourteen-cc-by-sa.webp";
import peaSeven from "../../assets/germination-pea-seven-cc-by-sa.webp";
import { maizeLeavesTitle, maizeSheathTitle, navyBeanSeriesTitle, peaFourteenDaysTitle, peaSevenDaysTitle } from "../germinationObservation";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

type Photo = {
  figure: Extract<SourceQuestionFigureSpec, { kind: "image" }>;
  url: string;
  credit: string;
  licence: { label: string; url: string };
};

const shareAlike = { label: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/" };

export const germinationPhotos = new Map<string, Photo>([
  [navyBeanSeriesTitle, {
    figure: {
      kind: "image", title: navyBeanSeriesTitle, src: beanSeries, width: 1050, height: 750,
      assetSHA256: "4b52d0dc67607abfe46030bc1781ad492c1f5eee2abcb64f493ce33ba170e308",
      alt: "Soldan sağa fasulye tohumu, ilk kısa kök, uzayan eğri gövdeyle yükselen çenekler ve geniş yeşil yapraklı fide.",
    },
    url: "https://commons.wikimedia.org/wiki/File:Navy_Bean_Seed_to_Seedling_Germination.jpg",
    credit: "B. Domangue · Wikimedia Commons · 1.050 px WebP",
    licence: shareAlike,
  }],
  [maizeSheathTitle, {
    figure: {
      kind: "image", title: maizeSheathTitle, src: maizeSheath, width: 1050, height: 591,
      assetSHA256: "95025f0cdcb93544e4abf8cf12743003e392597659389dfd32ee6d5850d39c12",
      alt: "Koyu toprağın içinden yukarı çıkan, uçta sivrilen açık renkli tek mısır sürgün kını.",
    },
    url: "https://commons.wikimedia.org/wiki/File:Maize_seedling_within_the_coleoptile.jpg",
    credit: "ICE BURNS6 · Wikimedia Commons · 1.050 px WebP",
    licence: shareAlike,
  }],
  [maizeLeavesTitle, {
    figure: {
      kind: "image", title: maizeLeavesTitle, src: maizeLeaves, width: 1003, height: 950,
      assetSHA256: "408df2bbbdd09ed13aa433075756c08f8b5dc4007581844b5c725b78886f67bb",
      alt: "Yan yana iki mısır fidesi. Toprağa yakın ince gövdelerin üstünde açılmış yeşil yapraklar var.",
    },
    url: "https://commons.wikimedia.org/wiki/File:Kecambah_jagung_Pj_IMG_20150525_172519.JPG",
    credit: "Kembangraps · Wikimedia Commons · 1.003 px WebP",
    licence: { label: "CC BY-SA 3.0", url: "https://creativecommons.org/licenses/by-sa/3.0/" },
  }],
  [peaSevenDaysTitle, {
    figure: {
      kind: "image", title: peaSevenDaysTitle, src: peaSeven, width: 607, height: 950,
      assetSHA256: "7957c09e37a9b8388163bdde22d503d5c23430c119529bdfd9458d9b10d776bd",
      alt: "Bezelye gözleminde yeşil sürgün toprağın üzerinde. İnce ve açık renkli bir ana kök aşağıya uzanmış, yan kökler iki yana ayrılmış.",
    },
    url: "https://commons.wikimedia.org/wiki/File:Erbse_(Pisum_sativum)_im_Rhizotron-7_Tage_nach_der_Saat-Josef_Schlaghecken.jpg",
    credit: "Josef Schlaghecken · Wikimedia Commons · 950 px WebP",
    licence: shareAlike,
  }],
  [peaFourteenDaysTitle, {
    figure: {
      kind: "image", title: peaFourteenDaysTitle, src: peaFourteen, width: 376, height: 950,
      assetSHA256: "de73be41c22c7bbcdd83adb36ea860a04bb01ae0766741a509cc998e95c3a95d",
      alt: "Bezelye gözleminde birkaç yeşil yapraklı sürgün toprağın üzerinde. Açık renkli ana kök ve dallanmış yan kökler aşağıda.",
    },
    url: "https://commons.wikimedia.org/wiki/File:Erbsen_(Pisum_sativum)_im_Rhizotron-14-Tage_nach_der_Saat-Josef_Schlaghecken.jpg",
    credit: "Josef Schlaghecken · Wikimedia Commons · 950 px WebP",
    licence: shareAlike,
  }],
]);
