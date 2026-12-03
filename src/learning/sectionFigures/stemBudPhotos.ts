import bud from "../../assets/searsia-axillary-bud-cc-by-sa.webp";
import maize from "../../assets/maize-stem-section-cc0.webp";
import sunflower from "../../assets/sunflower-stem-section-cc0.webp";
import { axillaryBudTitle, maizeStemCrossTitle, sunflowerStemCrossTitle } from "../stemBudEvidence";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

type StemPhoto = {
  url: string;
  credit: string;
  licence: { label: string; url: string };
  figure: Extract<SourceQuestionFigureSpec, { kind: "image" }>;
};

const microscopeCredit = "Berkshire Community College Bioscience Image Library · 40× özgün fotoğraf, 900 px WebP";
const cc0 = { label: "CC0 1.0", url: "https://creativecommons.org/publicdomain/zero/1.0/" };
const photos: StemPhoto[] = [
  {
    url: "https://commons.wikimedia.org/wiki/File:Searsia_angustifolia_(Rhus_angustifolia)_axillary_bud,_also_shoot_in_axil_of_trifoliate_leaf_5584.jpg",
    credit: "JonRichfield · 900 px WebP",
    licence: { label: "CC BY-SA 3.0", url: "https://creativecommons.org/licenses/by-sa/3.0/" },
    figure: {
      kind: "image", src: bud, title: axillaryBudTitle, width: 900, height: 630,
      assetSHA256: "1abcc7e94995de4f2ffb616a18a384ca1038ac42147554a0142d3b9d92a79dff",
      alt: "Searsia dalında sol taraftaki yaprak koltuğunda küçük kapalı tomurcuk, sağ taraftaki yaprak koltuğunda ise büyümüş bir yan sürgün görünür.",
    },
  },
  {
    url: "https://commons.wikimedia.org/wiki/File:Monocot_Stem_Zea_(35754019861).jpg",
    credit: microscopeCredit, licence: cc0,
    figure: {
      kind: "image", src: maize, title: maizeStemCrossTitle, width: 900, height: 507,
      assetSHA256: "96729d03d0ed7d1596054cdae6e6da7fae24de826502f10b392560c84a466a17",
      alt: "Mısır gövdesi enine kesitinin bir bölümünde iletim demetleri koyu, kenarları belirgin küçük adalar gibi görünür. Kenara doğru daha sık, içte daha seyrek dağılır.",
    },
  },
  {
    url: "https://commons.wikimedia.org/wiki/File:Herbaceous_Dicot_Stem_Young_Helianthus_(34731656652).jpg",
    credit: microscopeCredit, licence: cc0,
    figure: {
      kind: "image", src: sunflower, title: sunflowerStemCrossTitle, width: 900, height: 507,
      assetSHA256: "a9c36265df4a95de3a66f40573f8f392e302df58c8e07bc05c72307a020a091b",
      alt: "Genç ayçiçeği gövdesinin enine kesitinde geniş açık merkez ve onun çevresinde halka boyunca dizilmiş koyu boyalı iletim demetleri görülür.",
    },
  },
];

export const stemBudPhotos = new Map(photos.map(photo => [photo.figure.title, photo]));
