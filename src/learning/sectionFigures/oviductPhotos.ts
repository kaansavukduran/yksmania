import cilia from "../../assets/reproduction-oviduct-cilia-cc0.webp";
import crossSection from "../../assets/reproduction-oviduct-section-cc-by-sa.webp";
import { oviductCiliaTitle, oviductSectionTitle } from "../oviductAnatomy";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

type Photo = {
  figure: Extract<SourceQuestionFigureSpec, { kind: "image" }>;
  url: string;
  credit: string;
  licence: { label: string; url: string };
};

export const oviductPhotos = new Map<string, Photo>([
  [oviductSectionTitle, {
    figure: {
      kind: "image", title: oviductSectionTitle, src: crossSection, width: 1020, height: 950,
      assetSHA256: "53615e1651b7b17b421e0e1a9a4c3ca66edb4ab8b2db5e8911f7243d66aa7f43",
      alt: "İnsan yumurta kanalının enine kesiti. Açık renkli lümenin içine doğru çok sayıda mor doku kıvrımı uzanır. Dışta daha kalın pembe duvar bulunur.",
    },
    url: "https://commons.wikimedia.org/wiki/File:Normal_Fallopian_Tube,_Human.jpg",
    credit: "Ed Uthman · Wikimedia Commons · 1.020 px WebP",
    licence: { label: "CC BY-SA 2.0", url: "https://creativecommons.org/licenses/by-sa/2.0/" },
  }],
  [oviductCiliaTitle, {
    figure: {
      kind: "image", title: oviductCiliaTitle, src: cilia, width: 1050, height: 674,
      assetSHA256: "f730f95fdfe68c8fd356fed930d94f9963a891e381e43a31f9a11069beb17b30",
      alt: "Yumurta kanalı epitelinin yakın görüntüsü. Koyu çekirdekli uzun hücrelerin yukarıdaki açık boşluğa bakan kenarında ince siller görünür.",
    },
    url: "https://commons.wikimedia.org/wiki/File:Histology_of_ciliated_columnar_epithelium_of_the_fallopian_tube.jpg",
    credit: "Mikael Häggström · Wikimedia Commons · 1.050 px WebP",
    licence: { label: "CC0 1.0", url: "https://creativecommons.org/publicdomain/zero/1.0/" },
  }],
]);
