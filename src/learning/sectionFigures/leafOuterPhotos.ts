import grape from "../../assets/grape-leaf-veins-cc-by-sa.webp";
import locust from "../../assets/black-locust-compound-leaf-cc-by-sa.webp";
import maize from "../../assets/maize-leaf-parallel-veins-cc-by.webp";
import sheath from "../../assets/maize-leaf-sheath-cc-by-sa.webp";
import { grapeLeafTitle, locustLeafTitle, maizeLeafTitle, maizeSheathTitle } from "../leafOuterEvidence";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

type LeafPhoto = {
  url: string;
  credit: string;
  licence: { label: string; url: string };
  figure: Extract<SourceQuestionFigureSpec, { kind: "image" }>;
};
const shareAlike = { label: "CC BY-SA 3.0", url: "https://creativecommons.org/licenses/by-sa/3.0/" };

const photos: LeafPhoto[] = [
  {
    url: "https://commons.wikimedia.org/wiki/File:Vitis_vinifera_Rondo_leaf.jpg",
    credit: "UdenVH · 880 px WebP", licence: shareAlike,
    figure: {
      kind: "image", src: grape, title: grapeLeafTitle, width: 880, height: 488,
      assetSHA256: "1ed9399554eee1bd8fb1b450931555f36e2e698bab9e386b634a703654f951fa",
      alt: "Yazın yeşil ve sonbaharda kırmızı iki Rondo üzüm yaprağı. Her birinin lopları aynı ayaya bağlıdır. Sağdaki yaprakta açık renkli damarlar tabandan dışa dallanarak yayılır.",
    },
  },
  {
    url: "https://commons.wikimedia.org/wiki/File:Robinia_pseudoacacia_leaf.JPG",
    credit: "Ninjatacoshell · 880 px WebP", licence: shareAlike,
    figure: {
      kind: "image", src: locust, title: locustLeafTitle, width: 880, height: 584,
      assetSHA256: "9634079af95be604d9e79c2f9681065f65131c3553b617ed1d1c326f15b84df5",
      alt: "Bir yalancı akasya yaprağında sarı oval yaprakçıklar ortak eksenin iki yanına bağlanır. Oval bir uç yaprakçığı vardır. Alttaki madeni para ölçek karşılaştırması için fotoğrafa konmuştur.",
    },
  },
  {
    url: "https://commons.wikimedia.org/wiki/File:Starr-110731-8141-Zea_mays-habit_cv_JB_White_backlit_leaf-Hawea_Pl_Olinda-Maui_(22735175163).jpg",
    credit: "Forest ve Kim Starr · 880 px WebP",
    licence: { label: "CC BY 2.0", url: "https://creativecommons.org/licenses/by/2.0/" },
    figure: {
      kind: "image", src: maize, title: maizeLeafTitle, width: 660, height: 880,
      assetSHA256: "796aa511ebc6e3e8350de5161bb9864f9ec3691e7a2e24a9a0ca922363fa7241",
      alt: "Arkadan aydınlanan yeşil mısır ayasında yan damarlar, yaprağın uzun ekseninde birbirine yakın doğrultuda uzanan açık renkli ince çizgiler gibi görünür.",
    },
  },
  {
    url: "https://commons.wikimedia.org/wiki/File:Zea_mays_convar._saccharata_leaf_sheet,_bladschede_suikermais.jpg",
    credit: "Rasbak · 880 px WebP", licence: shareAlike,
    figure: {
      kind: "image", src: sheath, title: maizeSheathTitle, width: 597, height: 880,
      assetSHA256: "f69d0d442efdc8fc8d7fa97095211590af11c0c27daecf0da9571f83f30e6d08",
      alt: "Şeker mısırı gövdesinin çevresini açık yeşil bir yaprak kını sarar. Kının üst bölümünden yana uzayan uzun yaprak ayası görülür.",
    },
  },
];

export const leafOuterPhotos = new Map(photos.map(photo => [photo.figure.title, photo]));
