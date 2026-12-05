import sail from "../../assets/heeling-sailboat-naliuka.jpg";
import roof from "../../assets/floyd-roof-fema.jpg";
import { sailObservationTitle, stormRoofTitle } from "../flowPressureObservations";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

const photos = [
  {
    title: sailObservationTitle,
    alt: "Açık beyaz yelkenli bir tekne arkadan görülüyor. Yelken direği ufuk çizgisine göre yana yatmış ve teknenin arkasında köpüklü iz var.",
    asset: sail,
    width: 533,
    height: 800,
    assetSHA256: "16764ce92522b5e4fd218e1fcadb793ade897ca10fe72cf64153832837c48bfc",
    url: "https://commons.wikimedia.org/w/index.php?title=File:Heeling_sailboat.jpg&oldid=1295774783",
    credit: "Katsiaryna Naliuka · Wikimedia Commons · Yeniden boyutlandırıldı",
    licence: { label: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/" },
  },
  {
    title: stormRoofTitle,
    alt: "Mavi bir evin çatısının sağ bölümü açılmış. Açılan bölümde tahta yüzey ve beyaz örtü görünüyor.",
    asset: roof,
    width: 800,
    height: 600,
    assetSHA256: "e895f2c8b027036904a7e2b4806f36a8f6adb6b645c50dcb3606c06562b54dee",
    url: "https://commons.wikimedia.org/w/index.php?title=File:FEMA_-_24_-_Photograph_by_Dave_Saville_taken_on_10-12-1999_in_North_Carolina.jpg&oldid=1107763071",
    credit: "Dave Saville · FEMA · Wikimedia Commons · Yeniden boyutlandırıldı",
    licence: { label: "Kamu malı", url: "https://commons.wikimedia.org/wiki/Commons:Licensing#Public_domain" },
  },
] as const;

export const flowPressureObservationPhotos = photos.map(({ title, alt, asset, width, height, assetSHA256, ...attribution }) => {
  const figure = { kind: "image", title, alt, src: asset, width, height, assetSHA256 } satisfies SourceQuestionFigureSpec;
  return [title, { figure, ...attribution }] as const;
});
