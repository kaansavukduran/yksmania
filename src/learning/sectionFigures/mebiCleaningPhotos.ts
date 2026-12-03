import handwash from "../../assets/mebi-handwash-cdc.webp";
import powder from "../../assets/mebi-detergent-powder-cc-by-sa.webp";
import bars from "../../assets/mebi-soap-bars-cc0.webp";
import { cleaningSamples } from "../mebiCleaningSamples";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

const images = [
  { src: handwash, width: 406, height: 620, assetSHA256: "c729771230e769f2f555aeec59a51de604cdbd04ea8fd97e9a535ceb362c465c" },
  { src: powder, width: 620, height: 463, assetSHA256: "6a066dc2ef2939ead5dedd8e0bac601f65523c2a21206e519482e30024162d70" },
  { src: bars, width: 620, height: 412, assetSHA256: "cd200cfad982abd9b6757c1773fd6771d70a72742c9cc3b58fbe11b3c39c0d7a" },
] as const;

export const mebiCleaningPhotos = new Map(cleaningSamples.map((sample, index) => {
  const figure = { kind: "image", title: sample.title, alt: sample.observed, ...images[index] } satisfies SourceQuestionFigureSpec;
  return [sample.title, {
    figure,
    url: sample.source,
    credit: sample.credit,
    licence: "licence" in sample ? sample.licence : undefined,
  }] as const;
}));
