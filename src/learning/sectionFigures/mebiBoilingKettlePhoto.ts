import photo from "../../assets/boiling-water-kettle-cc-by-sa.webp";
import { boilingKettleTitle } from "../mebiBoilingPressure";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

export const mebiBoilingKettlePhoto = {
  kind: "image",
  title: boilingKettleTitle,
  alt: "Şeffaf elektrikli su ısıtıcısının içindeki suda, yüzeyin altında çok sayıda kabarcık görülüyor.",
  src: photo,
  width: 534,
  height: 640,
  assetSHA256: "e02bc590bdc3b684ae10889ee0665982a102c9169288d37d6447bdd09c3e0fd9",
} satisfies SourceQuestionFigureSpec;
