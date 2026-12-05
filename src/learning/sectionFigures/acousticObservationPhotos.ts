import twist from "../../assets/tacoma-bridge-twist-elliot.jpg";
import collapse from "../../assets/tacoma-bridge-collapse-elliot.jpg";
import selimiye from "../../assets/selimiye-dome-muslu.jpg";
import {
  selimiyeDomePhotoTitle, tacomaCollapsePhotoTitle, tacomaTwistingPhotoTitle,
} from "../mebiAcousticObservations";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

const archive = "Barney Elliot · Prelinger Archives · Wikimedia Commons";
const publicDomain = { label: "CC0 (kamu malı)", url: "https://creativecommons.org/publicdomain/zero/1.0/" };
const photos = [
  {
    title: tacomaTwistingPhotoTitle,
    alt: "Dört siyah beyaz arşiv karesi. Köprü tabliyesi ilk iki karede yandan, son iki karede yol hizasından farklı eğimlerde görülüyor.",
    asset: twist,
    width: 629,
    height: 471,
    assetSHA256: "938d2d2ccc0c527de60b34b5ce309934bd00e210e4fbe079e910bba002339ae6",
    url: "https://commons.wikimedia.org/w/index.php?title=File:Tacoma_bridge_torsional_instability.png&oldid=1098354481",
    credit: archive + " · JPEG’e dönüştürüldü",
    licence: publicDomain,
  },
  {
    title: tacomaCollapsePhotoTitle,
    alt: "Siyah beyaz arşiv karesinde köprünün bir bölümü kopmuş, suya doğru düşüyor.",
    asset: collapse,
    width: 820,
    height: 615,
    assetSHA256: "70cacccab65863de2baab63bb9a993338af02c95b5fda035451d3719b1be64da",
    url: "https://commons.wikimedia.org/w/index.php?title=File:Tacoma_Narrows_still.png&oldid=1270806364",
    credit: archive + " · Yeniden boyutlandırıldı ve JPEG’e dönüştürüldü",
    licence: publicDomain,
  },
  {
    title: selimiyeDomePhotoTitle,
    alt: "Selimiye Camii’nin ana kubbesi ortada, çevresindeki kemer ve pencereler alttan görülüyor.",
    asset: selimiye,
    width: 850,
    height: 565,
    assetSHA256: "acbfd3e629b8a979643d82c9684dd838330c83b45e0b22018a86b5bf7cddeb6f",
    url: "https://commons.wikimedia.org/w/index.php?title=File:Interior_of_dome,_Selimiye_Mosque,_Edirne_-_Tarik_Kaan_Muslu.jpg&oldid=1221141315",
    credit: "Tarık Kaan Muslu · Wikimedia Commons · Yeniden boyutlandırıldı",
    licence: { label: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/" },
  },
] as const;

export const acousticObservationPhotos = photos.map(({ title, alt, asset, width, height, assetSHA256, ...credit }) => {
  const figure = { kind: "image", title, alt, src: asset, width, height, assetSHA256 } satisfies SourceQuestionFigureSpec;
  return [title, { figure, ...credit }] as const;
});
