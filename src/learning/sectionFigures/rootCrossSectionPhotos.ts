import buttercup from "../../assets/buttercup-root-cross-section-cc0.webp";
import maize from "../../assets/maize-root-cross-section-cc0.webp";
import { buttercupRootCrossTitle, maizeRootCrossTitle } from "../rootCrossSectionEvidence";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

type RootSectionPhoto = {
  url: string;
  magnification: number;
  figure: Extract<SourceQuestionFigureSpec, { kind: "image" }>;
};

const observations: RootSectionPhoto[] = [
  {
    url: "https://commons.wikimedia.org/wiki/File:Monocot_Root_Zea_(34745602191).jpg",
    magnification: 100,
    figure: {
      kind: "image", src: maize, width: 970, height: 547, title: maizeRootCrossTitle,
      assetSHA256: "1fddf7030141f3dff106a46ed8c6479431b671db903ffd1cdb6fc8b29e539976",
      alt: "Mısır kökü enine kesitinde ortada küçük hücreli geniş öz, çevresinde bir halka boyunca sıralanan açık renkli iri ksilem damarları vardır. En dıştaki geniş doku kortekstir.",
    },
  },
  {
    url: "https://commons.wikimedia.org/wiki/File:Young_Herbaceous_Dicot_Root_Ranunculus_(34745654101).jpg",
    magnification: 40,
    figure: {
      kind: "image", src: buttercup, width: 970, height: 547, title: buttercupRootCrossTitle,
      assetSHA256: "e55de6f09760ce82fbbc1342b878cf3a395e0332a793eb87253571d87c042a6a",
      alt: "Genç düğün çiçeği kökü enine kesitinde geniş açık renkli bir korteks, ortada ise merkezden farklı yönlere uzanan daha koyu ksilem kolları görünür.",
    },
  },
];

export const rootCrossSectionPhotos = new Map(observations.map(({ figure, url, magnification }) => [figure.title, {
  figure, url,
  credit: `Berkshire Community College Bioscience Image Library · ${magnification}× özgün fotoğraf, 970 px WebP`,
  licence: { label: "CC0 1.0", url: "https://creativecommons.org/publicdomain/zero/1.0/" },
}]));
