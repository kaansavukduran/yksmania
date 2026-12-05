import mountain from "../../assets/matterhorn-may-snow.jpg";
import footprint from "../../assets/hiking-boot-snow-print.jpg";
import { snowFootprintPhotoTitle, snowyMountainPhotoTitle } from "../icePressureObservations";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

const photos = [
  {
    title: snowyMountainPhotoTitle,
    alt: "İsviçre Alpleri’nde Matterhorn ve çevresinde, güneş ile gölge alanların yanında beyaz kar örtüsü görülüyor.",
    asset: mountain,
    width: 800,
    height: 533,
    sha256: "82224fd119a72b3e7c535954cad4df4ce72bf7a435cf23019c3d9f3f86ba11f7",
    filename: "Peak_of_Matterhorn.jpg",
    revision: "1209450041",
    credit: "OlhaSolodenko · Wikimedia Commons · 800 px, yeniden boyutlandırıldı",
    licence: { label: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/" },
  },
  {
    title: snowFootprintPhotoTitle,
    alt: "Solda bir çift yürüyüş ayakkabısı, sağda beyaz kar üzerinde taban deseninin izi görülüyor.",
    asset: footprint,
    width: 800,
    height: 463,
    sha256: "c429253a82512b14acbff245420ab01ecc27e08986f251a79b3d622c4dfdfd2c",
    filename: "Hiking_boots_and_foot_print_in_fresh_snow.jpeg",
    revision: "1095883892",
    credit: "Th. Voekler · Wikimedia Commons · 800 px, yeniden boyutlandırıldı",
    licence: { label: "CC BY-SA 3.0", url: "https://creativecommons.org/licenses/by-sa/3.0/" },
  },
] as const;

export const icePressureObservationPhotos = photos.map(({ title, alt, asset, width, height, sha256, filename, revision, ...attribution }) => {
  const figure = { kind: "image", title, alt, src: asset, width, height, assetSHA256: sha256 } satisfies SourceQuestionFigureSpec;
  const url = `https://commons.wikimedia.org/w/index.php?title=File:${filename}&oldid=${revision}`;
  return [title, { figure, url, ...attribution }] as const;
});
