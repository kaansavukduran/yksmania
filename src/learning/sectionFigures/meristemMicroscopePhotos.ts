import allium from "../../assets/meristem-allium-root-cc0.webp";
import coleus from "../../assets/meristem-coleus-shoot-cc-by-sa.webp";
import { meristemRootPhotoTitle, meristemShootPhotoTitle } from "../meristemMicroscopeEvidence";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

const root = {
  kind: "image",
  title: meristemRootPhotoTitle,
  src: allium,
  width: 950,
  height: 536,
  assetSHA256: "8d62e3be1bba7857ffccdbaa072b1e1312fbaed3745d8edae90d1f071787f3c7",
  alt: "Soğan kökünün boyuna mikroskop kesiti. Yeşil boyalı kökün alt ucunu kavisli kök şapkası sarar. Gerisinde küçük ve sık dizilmiş hücreler görülür.",
} satisfies SourceQuestionFigureSpec;

const shoot = {
  kind: "image",
  title: meristemShootPhotoTitle,
  src: coleus,
  width: 950,
  height: 701,
  assetSHA256: "8b507ef514d84f164c8b3f8dba4cd32437297bd45f956214939aa0509841970c",
  alt: "Süs ısırganı sürgün ucu mikroskop kesiti. E ortadaki kubbe biçimli meristemi, F ve G yaprak taslaklarını, H yandaki koltuk tomurcuğunu gösterir.",
} satisfies SourceQuestionFigureSpec;

export const meristemMicroscopePhotos = new Map([
  [root.title, {
    figure: root,
    url: "https://commons.wikimedia.org/wiki/File:Apical_Meristem_in_Allium_Root_Tip_(23581053848).jpg",
    credit: "Berkshire Community College Bioscience Image Library · 40× özgün fotoğraf, 950 px WebP",
    licence: { label: "CC0 1.0", url: "https://creativecommons.org/publicdomain/zero/1.0/" },
  }],
  [shoot.title, {
    figure: shoot,
    url: "https://commons.wikimedia.org/wiki/File:Coleus_stemtip_L.jpg",
    credit: "Jon Houseman ve Matthew Ford · 950 px WebP",
    licence: { label: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/" },
  }],
]);
