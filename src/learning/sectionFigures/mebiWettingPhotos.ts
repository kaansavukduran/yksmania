import wood from "../../assets/surface-wood-water-drops.jpg";
import tap from "../../assets/surface-tap-water-droplets.jpg";
import fly from "../../assets/surface-snipe-fly-dew.jpg";
import { insectDewTitle, tapDropsTitle, woodDropsTitle } from "../mebiWetting";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

const photos: {
  figure: Extract<SourceQuestionFigureSpec, { kind: "image" }>;
  url: string;
  credit: string;
  licence: { label: string; url: string };
}[] = [
  {
    figure: {
      kind: "image", title: woodDropsTitle, src: wood, width: 960, height: 720,
      assetSHA256: "2a6033c1cec9e5ae29ce12f4f4dd5c6445a73a083b599f8d21bbcf11fb658deb",
      alt: "Ahşap zeminde birbirine değmeyen, farklı büyüklükte yuvarlak su damlaları görülüyor.",
    },
    url: "https://commons.wikimedia.org/wiki/File:Resiliance.jpg",
    credit: "Brossmjo · Wikimedia Commons · 960 px",
    licence: { label: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/" },
  },
  {
    figure: {
      kind: "image", title: tapDropsTitle, src: tap, width: 500, height: 1111,
      assetSHA256: "81b6d6f875385435e724796401121470dfefe330072889ddca2abec8a1a40b10",
      alt: "Metal musluğun altına tutunmuş bir damla ve ağzının altında havada duran iki ayrı su damlası görülüyor.",
    },
    url: "https://commons.wikimedia.org/wiki/File:Water_droplets_from_tap.jpg",
    credit: "Shiva Theerthagiri · Wikimedia Commons · 500 px",
    licence: { label: "CC BY 4.0", url: "https://creativecommons.org/licenses/by/4.0/" },
  },
  {
    figure: {
      kind: "image", title: insectDewTitle, src: fly, width: 960, height: 640,
      assetSHA256: "95e2fed9102251dfacabc8edd3e99a73b49cb6999a2d65f41d94fcd701883ede",
      alt: "Yeşil bir otun altında asılı böceğin kanadı ve gövdesi ile otun kenarı küçük çiy damlalarıyla kaplı.",
    },
    url: "https://commons.wikimedia.org/wiki/File:Snipe_fly_Rhagio_scolopaceus_with_dew.jpg",
    credit: "Richard Bartz · Wikimedia Commons · 960 px",
    licence: { label: "CC BY-SA 2.5", url: "https://creativecommons.org/licenses/by-sa/2.5/" },
  },
];

export const wettingPhotos = new Map(photos.map(photo => [photo.figure.title, photo]));
