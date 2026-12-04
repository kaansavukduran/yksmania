import comparison from "../../assets/nih-alzheimer-brain-comparison.jpg";
import denali from "../../assets/nps-denali-walk.jpg";
import { alzheimerObservationTitle } from "../alzheimerObservationEvidence";
import { outdoorMovementTitle } from "../outdoorMovementEvidence";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

const figure: Extract<SourceQuestionFigureSpec, { kind: "image" }> = {
  kind: "image",
  src: comparison,
  title: alzheimerObservationTitle,
  width: 592,
  height: 583,
  assetSHA256: "48f6419a36c7de0490d5f0f609b0d029bf9d373795e9c36e89352c1cb2978a67",
  alt: "Solda sağlıklı beyin, sağda ileri Alzheimer beyni kesiti. Sağdaki kesitte kıvrımlar arasındaki açıklıklar ve ortadaki koyu boşluk daha geniş görünür.",
};

const walkingFigure: Extract<SourceQuestionFigureSpec, { kind: "image" }> = {
  kind: "image",
  src: denali,
  title: outdoorMovementTitle,
  width: 1000,
  height: 750,
  assetSHA256: "d187afeb0574eee333e6e479e1d974f575e3695d05c538a012efeb2e904ee655",
  alt: "Denali’de iki sırt çantalı yürüyüşçü taşlık dere yatağının kenarında ilerliyor. Solda çalılar, arkada yamaçlar var.",
};

const publicDomain = { label: "Kamu malı", url: "https://creativecommons.org/publicdomain/mark/1.0/" };
export const nervousSystemObservationPhotos = new Map([
  [alzheimerObservationTitle, {
    figure,
    url: "https://www.flickr.com/photos/nihgov/24239522109/",
    credit: "National Institute on Aging · NIH",
    licence: publicDomain,
  }],
  [outdoorMovementTitle, {
    figure: walkingFigure,
    url: "https://npgallery.nps.gov/AssetDetail/73f66596-92a4-4fed-a6db-c0499458f8b1",
    credit: "National Park Service · Denali",
    licence: publicDomain,
  }],
]);
