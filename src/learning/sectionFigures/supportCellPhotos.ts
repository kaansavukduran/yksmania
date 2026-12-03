import pearPhoto from "../../assets/pear-sclereids-cc0.webp";
import sunflowerPhoto from "../../assets/sunflower-fiber-cap-cc0.webp";
import { pearSclereidTitle, sunflowerFiberTitle } from "../supportCellEvidence";
import { vascularBundlePhotoTitle } from "../xylemFormationEvidence";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

const pear = {
  kind: "image",
  title: pearSclereidTitle,
  src: pearPhoto,
  width: 950,
  height: 536,
  assetSHA256: "0533a918c08aa60f7c9460dc9d95b954aef8260170e7b5e805a3c7abf941918c",
  alt: "Armut meyvesinin kesitinde ince yeşil çeperli geniş parankima hücreleri arasında, koyu kırmızı taş hücreleri küçük kümeler oluşturur.",
} satisfies SourceQuestionFigureSpec;

const fibers = {
  kind: "image",
  title: sunflowerFiberTitle,
  src: sunflowerPhoto,
  width: 950,
  height: 536,
  assetSHA256: "e3b1da4de2b6ea85aee9554c328a00c31c64bcd59ea58fbd01bdd312b610f6ea",
  alt: "Ayçiçeği gövdesinin kesitinde dış yüzey sağdadır. Ortadaki demetin sağında dar boşluklu koyu kırmızı destek lifleri, daha iç tarafında birkaç geniş açıklıklı ksilem elemanı görülür.",
} satisfies SourceQuestionFigureSpec;

const licence = { label: "CC0 1.0", url: "https://creativecommons.org/publicdomain/zero/1.0/" };
const owner = "Berkshire Community College Bioscience Image Library";
const sunflowerObservation = {
  url: "https://commons.wikimedia.org/wiki/File:Herbaceous_Dicot_Stem_Vascular_Bundle_in_Older_Helianthus_(35053073093).jpg",
  credit: `${owner} · 400× özgün fotoğraf, 950 px WebP`,
  licence,
};

export const supportCellPhotos = new Map([
  [pear.title, {
    figure: pear,
    url: "https://commons.wikimedia.org/wiki/File:Sclereids_in_Pyrus_pear_(36452689110).jpg",
    credit: `${owner} · 100× özgün fotoğraf, 950 px WebP`,
    licence,
  }],
  [fibers.title, { figure: fibers, ...sunflowerObservation }],
]);

export const vascularBundlePhotos = new Map([[vascularBundlePhotoTitle, {
  ...sunflowerObservation,
  figure: {
    ...fibers,
    title: vascularBundlePhotoTitle,
    alt: "Ayçiçeği gövdesinde dış yüzey sağdadır. Öne çıkan demette soldaki geniş lümenli yapılar ksilemdir. Daha sağdaki küçük açık yeşil hücreler floemde, koyu kırmızı destek lifleri floemin dışında yer alır.",
  },
}]]);
