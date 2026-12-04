import lymphocyte from "../../assets/blood-smear-lymphocyte-cdc-18862.jpg";
import neutrophil from "../../assets/blood-smear-neutrophil-cdc-18910.jpg";
import {
  lymphocyteBloodSmearTitle,
  neutrophilBloodSmearTitle,
} from "../bloodObservationEvidence";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

const microscopyPhoto = (
  title: string,
  src: string,
  assetSHA256: string,
  alt: string,
  number: number,
  provider: string,
) => {
  const url = `https://wwwn.cdc.gov/phil/Details.aspx?pid=${number}`;
  const figure: Extract<SourceQuestionFigureSpec, { kind: "image" }> = {
    kind: "image",
    title,
    src,
    width: 700,
    height: 460,
    assetSHA256,
    alt,
  };
  return {
    figure,
    url,
    credit: `CDC / ${provider} · Public Health Image Library ${number}`,
    licence: { label: "Kamu malı", url },
  };
};

export const bloodMicroscopyPhotos = new Map([
  [
    lymphocyteBloodSmearTitle,
    microscopyPhoto(
      lymphocyteBloodSmearTitle,
      lymphocyte,
      "20adaa786ae4fea0178b3a88a3139ec5f228a981ea15ee88519da41e70038d29",
      "Açık pembe alyuvarlarla çevrili, yuvarlak ve koyu mor çekirdekli bir lenfosit.",
      18862,
      "Dr. Chandler Ballard",
    ),
  ],
  [
    neutrophilBloodSmearTitle,
    microscopyPhoto(
      neutrophilBloodSmearTitle,
      neutrophil,
      "a67bef85a37217fdd2e83dcdca5e6884310648e83a36e47e42340c34349b5126",
      "Mavi okun gösterdiği akyuvarın mor çekirdeği birkaç loba ayrılır. Çevrede daha açık pembe alyuvarlar bulunur.",
      18910,
      "Dr. F. Gilbert",
    ),
  ],
]);
