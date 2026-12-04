import coin from "../../assets/density-dime-2005.png";
import wheel from "../../assets/density-aluminium-wheel.jpg";
import plane from "../../assets/density-boeing-787.jpg";
import { aircraftCompositeTitle, coinAlloyTitle, wheelAlloyTitle } from "../mebiDensityMaterials";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

const materials: {
  figure: Extract<SourceQuestionFigureSpec, { kind: "image" }>;
  url: string;
  credit: string;
  licence: { label: string; url: string };
}[] = [
  {
    figure: {
      kind: "image", title: coinAlloyTitle, src: coin, width: 738, height: 734,
      assetSHA256: "4c1a85eea7f385cd57caffd29b225eb5f1f0444bb509dec270e26b2c97a7fab8",
      alt: "2005 tarihli, gri metal renkli ABD 10 sent parasının ön yüzünde Roosevelt portresi.",
    },
    url: "https://commons.wikimedia.org/wiki/File:2005-Dime-Obv-Unc-P.png",
    credit: "United States Mint · Wikimedia Commons · özgün PNG",
    licence: { label: "ABD kamu malı", url: "https://commons.wikimedia.org/wiki/Template:PD-USGov" },
  },
  {
    figure: {
      kind: "image", title: wheelAlloyTitle, src: wheel, width: 960, height: 713,
      assetSHA256: "be9f58d77a49a84606766771f25f2a311350f00f05c83d7e89eccbfa72827f8f",
      alt: "Siyah lastiğin içinde gümüş renkli alüminyum alaşım jant ve merkezden dışa uzanan kollar görülüyor.",
    },
    url: "https://commons.wikimedia.org/wiki/File:Alumwheel.jpg",
    credit: "Angela2109 · Wikimedia Commons · 960 px",
    licence: { label: "Haklar bırakılmış", url: "https://commons.wikimedia.org/wiki/File:Alumwheel.jpg#Licensing" },
  },
  {
    figure: {
      kind: "image", title: aircraftCompositeTitle, src: plane, width: 960, height: 720,
      assetSHA256: "5a96be814370f73ee02e1e6d847f08c8e32b1472f8984d2d11da5584f2f530b2",
      alt: "Boeing 787-8 uçarken alttan görülüyor. Kanatlar, iki motor ve uzun gövde seçiliyor.",
    },
    url: "https://commons.wikimedia.org/wiki/File:Boeing_787-8_planform.jpg",
    credit: "Compdude123 · Wikimedia Commons · 960 px",
    licence: { label: "CC BY-SA 3.0", url: "https://creativecommons.org/licenses/by-sa/3.0/" },
  },
];

export const densityMaterialPhotos = new Map(materials.map(material => [material.figure.title, material]));
