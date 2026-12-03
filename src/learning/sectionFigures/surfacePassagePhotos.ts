import strawberry from "../../assets/strawberry-guttation-cc-by-sa.webp";
import rose from "../../assets/rose-prickles-cc-by.webp";
import rowan from "../../assets/rowan-lenticels-cc-by.webp";
import { hydathodeSection, lenticelSection, rosePrickleSection } from "../surfacePassagesEvidence";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

type Photo = {
  url: string;
  credit: string;
  licence: { label: string; url: string };
  figure: Extract<SourceQuestionFigureSpec, { kind: "image" }>;
};

const observations: Photo[] = [
  {
    url: "https://commons.wikimedia.org/wiki/File:Guttation_on_strawberry_leaves_02.jpg",
    credit: "Neworion · çilek yaprakları, 880 px WebP",
    licence: { label: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/" },
    figure: {
      kind: "image", title: hydathodeSection, src: strawberry, width: 880, height: 660,
      assetSHA256: "006cea367c06bf0b8ca47f8f1f0b4ddaf4d258b31b5e7ad52617c72b1303731a",
      alt: "Güneş alan çilek yapraklarında saydam damlalar dişli yaprak kenarındaki uçlar boyunca sıralanmış.",
    },
  },
  {
    url: "https://commons.wikimedia.org/wiki/File:Rose_prickle.jpg",
    credit: "John Desjarlais · gül gövdesi, 880 px WebP",
    licence: { label: "CC BY 2.0", url: "https://creativecommons.org/licenses/by/2.0/" },
    figure: {
      kind: "image", title: rosePrickleSection, src: rose, width: 811, height: 880,
      assetSHA256: "164bea806bd14dde0024f5030e43716f025a8ef7d4dbcac20fc2edd07664f417",
      alt: "Kırmızı gül gövdesinin iki yanında tabanı geniş ve ucu sivrilen iki yüzey çıkıntısı var.",
    },
  },
  {
    url: "https://commons.wikimedia.org/wiki/File:Lenticels_on_Rowan_bark,_Chapeltoun,_North_Ayrshire.jpg",
    credit: "Rosser1954 · üvez kabuğu, 880 px WebP",
    licence: { label: "CC BY 4.0", url: "https://creativecommons.org/licenses/by/4.0/" },
    figure: {
      kind: "image", title: lenticelSection, src: rowan, width: 765, height: 880,
      assetSHA256: "944a53f4fa9b73700489f45b21467dea1dc3aec01133d6178205cb7077eae4b4",
      alt: "Üvezin açık gri kabuğunda kısa, koyu ve yatay çok sayıda lentisel bulunuyor.",
    },
  },
];

export const surfacePassagePhotos = new Map(observations.map(observation => [observation.figure.title, observation]));
