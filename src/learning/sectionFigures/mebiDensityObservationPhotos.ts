import ebruProcess from "../../assets/density-ebru-tokat-first.jpg";
import ebruDetail from "../../assets/density-ebru-tokat-detail.jpg";
import khaziniPage from "../../assets/density-khazini-balance-ljs386.jpg";
import { marblingDetailTitle, marblingProcessTitle, wisdomBalanceTitle } from "../mebiDensityObservations";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

const marblingLicence = { label: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/" };
const photos: {
  figure: Extract<SourceQuestionFigureSpec, { kind: "image" }>;
  url: string;
  credit: string;
  licence: { label: string; url: string };
}[] = [
  {
    figure: {
      kind: "image", title: marblingProcessTitle, src: ebruProcess, width: 960, height: 638,
      assetSHA256: "df4ecd04114805cec90af1918eff779b7f168d6324c6ce34446a60d1edd08e5e",
      alt: "Dikdörtgen ebru teknesinde, koyu renkli sıvı üzerindeki yeşil damlanın yakınında ince bir boyama ucu tutuluyor.",
    },
    url: "https://commons.wikimedia.org/wiki/File:Tokat_Ta%C5%9F_Han_in_2004_Ebru_making_2047.jpg",
    credit: "Dosseman · Tokat Taş Han, 2004 · 960 px Wikimedia sürümü",
    licence: marblingLicence,
  },
  {
    figure: {
      kind: "image", title: marblingDetailTitle, src: ebruDetail, width: 960, height: 638,
      assetSHA256: "158311bfa3289ec4bc5a16e4d2158ca560bcb258befb9bbe09f364a1bf738ea2",
      alt: "Aynı atölyedeki ebru teknesinin koyu sıvı yüzeyinde, uzayan uçları olan yeşil bir desen görünüyor.",
    },
    url: "https://commons.wikimedia.org/wiki/File:Tokat_Ta%C5%9F_Han_in_2004_Ebru_making_2048.jpg",
    credit: "Dosseman · Tokat Taş Han, 2004 · 960 px Wikimedia sürümü",
    licence: marblingLicence,
  },
  {
    figure: {
      kind: "image", title: wisdomBalanceTitle, src: khaziniPage, width: 960, height: 784,
      assetSHA256: "cd4a76bcb91544d51fd595d8f440a110a1421be6dff570681ecc3b7edd6ff6be",
      alt: "El yazmasındaki yatay terazi kolu bölümlere ayrılmış. Kolların iki yanında birkaç kefe, ortada kırmızı bir ağırlık çizimi yer alıyor.",
    },
    url: "https://openn.library.upenn.edu/Data/0001/html/ljs386.html#a192160",
    credit: "Penn Libraries · Schoenberg Collection LJS 386 · 960 px Wikimedia sürümü",
    licence: { label: "Kamu malı", url: "https://creativecommons.org/publicdomain/mark/1.0/" },
  },
];

export const densityObservationPhotos = new Map(photos.map(photo => [photo.figure.title, photo]));
