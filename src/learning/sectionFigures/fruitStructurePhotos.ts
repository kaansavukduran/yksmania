import apple from "../../assets/fruit-apple-section-cc-by-sa.webp";
import blackberries from "../../assets/fruit-blackberries-cc-by-sa.webp";
import cherries from "../../assets/fruit-cherries-cc-by-sa.webp";
import pineapple from "../../assets/fruit-pineapple-cc-by.webp";
import { appleFruitTitle, blackberryFruitTitle, cherryFruitTitle, pineappleFruitTitle } from "../seedAndFruitStructure";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

type Photo = {
  figure: Extract<SourceQuestionFigureSpec, { kind: "image" }>;
  url: string;
  credit: string;
  licence: { label: string; url: string };
};

const shareAlike = { label: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/" };

export const fruitStructurePhotos = new Map<string, Photo>([
  [cherryFruitTitle, {
    figure: {
      kind: "image", title: cherryFruitTitle, src: cherries, width: 900, height: 602,
      assetSHA256: "165725326155dda9927cc69cf4f6f5ab3c262643546b3d3dbfcffda55a287fc9",
      alt: "Yeşil yaprakların arasında, ayrı ince saplarla dala bağlı kırmızı kirazlar görünüyor.",
    },
    url: "https://commons.wikimedia.org/wiki/File:Cireres_madures_del_priorat_(Prunus_avium).JPG",
    credit: "Netol · Wikimedia Commons · 900 px WebP",
    licence: { label: "CC BY-SA 3.0", url: "https://creativecommons.org/licenses/by-sa/3.0/" },
  }],
  [blackberryFruitTitle, {
    figure: {
      kind: "image", title: blackberryFruitTitle, src: blackberries, width: 1000, height: 667,
      assetSHA256: "9f60bdbcd15c2ab8e1b6684a57c596f6e0fe242ea8f143c63bf73971e8c05793",
      alt: "Olgun böğürtlenin yüzeyinde birbirine bitişik, yuvarlak ve koyu renkli küçük meyvecikler görülüyor.",
    },
    url: "https://commons.wikimedia.org/wiki/File:Blackberry_(Rubus_fruticosus).jpg",
    credit: "Ivar Leidus · Wikimedia Commons · 1.000 px WebP",
    licence: shareAlike,
  }],
  [pineappleFruitTitle, {
    figure: {
      kind: "image", title: pineappleFruitTitle, src: pineapple, width: 562, height: 750,
      assetSHA256: "94a9e8bad1beb0bd4c0f161237d7f73f146953b95d22798ba0690b706c878aa0",
      alt: "Gelişmekte olan ananasın yüzeyi, sınırları görülebilen çok sayıda bölgeye ayrılmış. Üstünde sivri yapraklardan oluşan taç var.",
    },
    url: "https://commons.wikimedia.org/wiki/File:A_Developing_pineapple_(Ananas_comosus).jpg",
    credit: "Victorpeter001 · Wikimedia Commons · 750 px WebP",
    licence: { label: "CC BY 4.0", url: "https://creativecommons.org/licenses/by/4.0/" },
  }],
  [appleFruitTitle, {
    figure: {
      kind: "image", title: appleFruitTitle, src: apple, width: 1000, height: 750,
      assetSHA256: "76e905c8a810e637aedaebe31b7ee8a1ac85b43e7cb576a0435e875fb45a6ba3",
      alt: "Elma kesitinde çekirdeklerin bulunduğu küçük merkez, geniş açık renkli et ve dıştaki ince kırmızı kabuk görülüyor.",
    },
    url: "https://commons.wikimedia.org/wiki/File:Cross_section_of_Florina,_apple,_Chernihiv.jpg",
    credit: "Nickispeaki · Wikimedia Commons · 1.000 px WebP",
    licence: shareAlike,
  }],
]);
