import fuji from "../../assets/variation-fuji-sport-cc-by.webp";
import janus from "../../assets/variation-janus-cc-by-sa.webp";
import ladybirds from "../../assets/variation-ladybird-pair-cc-by-sa.webp";
import peppers from "../../assets/variation-pepper-colors-cc0.webp";
import snails from "../../assets/variation-snail-shells-cc-by-sa.webp";
import { appleMutationTitle, ladybirdVariationTitle, pepperVariationTitle, snailVariationTitle, tortoiseVariationTitle } from "../variationObservations";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

type Photo = {
  figure: Extract<SourceQuestionFigureSpec, { kind: "image" }>;
  url: string;
  credit: string;
  licence: { label: string; url: string };
};
const shareAlike3 = { label: "CC BY-SA 3.0", url: "https://creativecommons.org/licenses/by-sa/3.0/" };

export const variationPhotos = new Map<string, Photo>([
  [ladybirdVariationTitle, {
    figure: {
      kind: "image", title: ladybirdVariationTitle, src: ladybirds, width: 1050, height: 700,
      assetSHA256: "f1f45533832037bd162267c044dae74ce0bef64789a2c953b3b85e756774ac36",
      alt: "Çiçek tomurcuklarında yan yana iki uğur böceği. Birinde koyu zemin üzerinde kırmızı, diğerinde turuncu zemin üzerinde koyu benekler.",
    },
    url: "https://commons.wikimedia.org/wiki/File:Harlequin_ladybirds_(Harmonia_axyridis)_mating.jpg",
    credit: "Charles J. Sharp · Wikimedia Commons · 1.050 px WebP",
    licence: shareAlike3,
  }],
  [pepperVariationTitle, {
    figure: {
      kind: "image", title: pepperVariationTitle, src: peppers, width: 1050, height: 787,
      assetSHA256: "1a8335f8dd23b9b5f8aa382d5ba7ef0e4307390078c228d56dc6d6d759596d33",
      alt: "Üç dolmalık biber. Önde kırmızı ve sarı, arkada yeşil meyve görülüyor.",
    },
    url: "https://commons.wikimedia.org/wiki/File:Red,_Yellow,_and_Green_bell_peppers.jpg",
    credit: "Jiafei Slay Queen · Wikimedia Commons · 1.050 px WebP",
    licence: { label: "CC0 1.0", url: "https://creativecommons.org/publicdomain/zero/1.0/" },
  }],
  [snailVariationTitle, {
    figure: {
      kind: "image", title: snailVariationTitle, src: snails, width: 1050, height: 244,
      assetSHA256: "1f40172af15d1cf19427f9523ee5073a04cc159a0fd404494bb75d41054efad8",
      alt: "Dört Cepaea nemoralis örneği yan yana. Açık renkli, pembe ve sarı kabuklar var. İlk ve son örneklerde koyu sarmal bantlar belirgin.",
    },
    url: "https://commons.wikimedia.org/wiki/File:Polymorphism_in_Cepaea_nemoralis.jpg",
    credit: "Chiswick Chap · Wikimedia Commons · 1.050 px WebP",
    licence: shareAlike3,
  }],
  [appleMutationTitle, {
    figure: {
      kind: "image", title: appleMutationTitle, src: fuji, width: 710, height: 801,
      assetSHA256: "45b1882e2e60e36be276bf4297e8c91bbc6a525f794d4151e528ad39e76f364a",
      alt: "Fuji_M etiketi altında solda iki daha kırmızı elma. Fuji_Apple etiketi altında sağda iki açık renkli, kırmızı çizgili elma.",
    },
    url: "https://link.springer.com/article/10.1186/s12870-019-2018-1/figures/1",
    credit: "Chen ve ark. · BMC Plant Biology (2019) · Şekil 1A, kırpılmış WebP",
    licence: { label: "CC BY 4.0", url: "https://creativecommons.org/licenses/by/4.0/" },
  }],
  [tortoiseVariationTitle, {
    figure: {
      kind: "image", title: tortoiseVariationTitle, src: janus, width: 1050, height: 697,
      assetSHA256: "bacae2aba2d8628ae71dc8756be80dbe8113b9ace93fc898095e6893d656e7cd",
      alt: "Janus adlı kara kaplumbağasının önden görünümü. Tek kabuğun önünden yan yana iki baş çıkıyor.",
    },
    url: "https://commons.wikimedia.org/wiki/File:Janus01b_MHNG.jpg",
    credit: "Philippe Wagneur · Cenevre Doğa Tarihi Müzesi · 1.050 px WebP",
    licence: { label: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/" },
  }],
]);
