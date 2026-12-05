import lion from "../../assets/male-lion-bailey.jpg";
import canary from "../../assets/yellow-domestic-canary-yavbav09.jpg";
import { canaryPitchPhotoTitle, lionPitchPhotoTitle } from "../soundPitchObservation";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

const photos = [
  {
    title: lionPitchPhotoTitle,
    alt: "Yeleli bir erkek aslan bitkilerin arasında duruyor.",
    asset: lion,
    width: 800,
    height: 450,
    assetSHA256: "5ecd5eec77f8eaef6540ba115ef452912eeee5e622c26b11778e188a40d41e26",
    url: "https://commons.wikimedia.org/w/index.php?title=File:Male_Lion.jpg&oldid=1175398789",
    credit: "A. Bailey · Wikimedia Commons · Yeniden boyutlandırıldı",
    licence: { label: "CC BY-SA 3.0", url: "https://creativecommons.org/licenses/by-sa/3.0/" },
  },
  {
    title: canaryPitchPhotoTitle,
    alt: "Kahverengi dal üzerinde sarı ve beyaz tüylü bir evcil kanarya.",
    asset: canary,
    width: 787,
    height: 787,
    assetSHA256: "38177cd219bf6116f5ed81ea78bc677571f668800bfb0f6ce7c40ab1e0dc6f33",
    url: "https://commons.wikimedia.org/w/index.php?title=File:A_yellow_domestic_canary_on_a_stick.jpg&oldid=779149706",
    credit: "YavBav09 · Wikimedia Commons · JPEG yeniden kodlandı",
    licence: { label: "CC0", url: "https://creativecommons.org/publicdomain/zero/1.0/" },
  },
] as const;

export const soundPitchPhotos = photos.map(({ title, alt, asset, width, height, assetSHA256, ...credit }) => {
  const figure = { kind: "image", title, alt, src: asset, width, height, assetSHA256 } satisfies SourceQuestionFigureSpec;
  return [title, { figure, ...credit }] as const;
});
