import control from "../../assets/blueberry-control-auxin-study-cc-by.webp";
import auxin from "../../assets/blueberry-iba-auxin-study-cc-by.webp";
import { blueberryAuxinTitle, blueberryControlTitle, blueberryStudyUrl } from "../auxinExperimentEvidence";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

const licence = { label: "CC BY 4.0", url: "https://creativecommons.org/licenses/by/4.0/" };
const authors = "An, Zhang, Xu, Jiang ve Zhang · BMC Plant Biology, 2020";
const controlPhoto: Extract<SourceQuestionFigureSpec, { kind: "image" }> = {
  kind: "image", src: control, title: blueberryControlTitle, width: 900, height: 847,
  assetSHA256: "3e9967b0d7dde2ac4fec7be58163615702d71b9995dbe6d405863684a384528f",
  alt: "İyonları giderilmiş su verilen beş Biloxi yaban mersini çeliği. Alt sırada kök dipleri daha yakından görülür. Üst sıranın ölçek çubuğu 2 cm, alt sıranınki 5 mm.",
};
const auxinPhoto: Extract<SourceQuestionFigureSpec, { kind: "image" }> = {
  kind: "image", src: auxin, title: blueberryAuxinTitle, width: 900, height: 843,
  assetSHA256: "4ae9198709b34bbe5653d8eaab7578f62559a8cac2270e092398134d4335f254",
  alt: "IBA verilen beş Biloxi yaban mersini çeliği. Birçok çeliğin dip yakın planında ince kökler daha sık görünür. Üst sıranın ölçek çubuğu 2 cm, alt sıranınki 5 mm.",
};

export const auxinExperimentPhotos = new Map([
  [controlPhoto.title, { figure: controlPhoto, url: blueberryStudyUrl, credit: `${authors} · Şekil 1a, kırpılmış WebP`, licence }],
  [auxinPhoto.title, { figure: auxinPhoto, url: blueberryStudyUrl, credit: `${authors} · Şekil 1b, kırpılmış WebP`, licence }],
]);
