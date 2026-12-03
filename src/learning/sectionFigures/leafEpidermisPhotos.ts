import upper from "../../assets/leaf-upper-epidermis-cc0.webp";
import lower from "../../assets/leaf-lower-epidermis-cc0.webp";
import { lowerEpidermisTitle, upperEpidermisTitle } from "../leafEpidermisEvidence";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

type Observation = {
  url: string;
  figure: Extract<SourceQuestionFigureSpec, { kind: "image" }>;
};

const observations: Observation[] = [
  {
    url: "https://commons.wikimedia.org/wiki/File:Cuticle_overlying_upper_epidermis_in_mesophyte_leaf_(35103215772).jpg",
    figure: {
      kind: "image", title: upperEpidermisTitle, src: upper, width: 970, height: 547,
      assetSHA256: "9572ffad2641be5c48800c023f448c6e605a477429bd5598e030c608b76e87de",
      alt: "Kesitin alt kenarındaki ince koyu pembe örtü kütikuladır. İç tarafındaki iri hücreler üst epidermisin tek sırasını oluşturur. Daha içeride maviye boyanmış uzun palizat hücreleri görülür.",
    },
  },
  {
    url: "https://commons.wikimedia.org/wiki/File:Stomata_in_lower_epidermis_of_mesophyte_leaf_(34634953011).jpg",
    figure: {
      kind: "image", title: lowerEpidermisTitle, src: lower, width: 970, height: 547,
      assetSHA256: "c9b9f87283e125a72e37f470544a2ee101f17eae897f9cb04aabda91419378f8",
      alt: "Alttaki pembe sıralı hücreler alt epidermistir. Sıranın koyu, dar açıklıklarının üstünde hava boşlukları ve düzensiz sünger parankiması hücreleri vardır.",
    },
  },
];

export const leafEpidermisPhotos = new Map(observations.map(observation => [observation.figure.title, {
  ...observation,
  credit: "Berkshire Community College Bioscience Image Library · 400× özgün fotoğraf, 970 px WebP",
  licence: { label: "CC0 1.0", url: "https://creativecommons.org/publicdomain/zero/1.0/" },
}]));
