import carrot from "../../assets/carrot-taproot-cc-by-sa.webp";
import onion from "../../assets/onion-fibrous-roots-cc-by-sa.webp";
import { fibrousRootSection, taprootSection } from "../rootTypeEvidence";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

type RootPhoto = {
  url: string;
  credit: string;
  licence: { label: string; url: string };
  figure: Extract<SourceQuestionFigureSpec, { kind: "image" }>;
};

const photos: RootPhoto[] = [
  {
    url: "https://commons.wikimedia.org/wiki/File:Harvested_carrot.jpg",
    credit: "Hajia Hijjah · hasat edilmiş havuç, 880 px WebP",
    licence: { label: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/" },
    figure: {
      kind: "image", src: carrot, width: 880, height: 880, title: taprootSection,
      assetSHA256: "57889f8e64a3c22e81535e4b4b535e482f843fbac3367d59dcf807a8db439bf5",
      alt: "Yeşil yapraklarının yanında kalın turuncu havuç kökleri var. Her örnekte uçta incelen ana eksen ve bazı köklerde ince yan dallar görülür.",
    },
  },
  {
    url: "https://commons.wikimedia.org/wiki/File:OnionBulbRoots.jpg",
    credit: "Jonathunder · hasat edilmiş soğan, 880 px WebP",
    licence: { label: "CC BY-SA 3.0", url: "https://creativecommons.org/licenses/by-sa/3.0/" },
    figure: {
      kind: "image", src: onion, width: 880, height: 879, title: fibrousRootSection,
      assetSHA256: "adcc138eb93bcc849c2df036fa42da063696acaa869d93ec08f0570b33814ea7",
      alt: "Beyaz soğanların tabanında bir arada çıkan, benzer kalınlık ve uzunlukta açık renkli ince kökler görülür.",
    },
  },
];

export const rootTypePhotos = new Map(photos.map(photo => [photo.figure.title, photo]));
