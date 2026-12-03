import photo from "../../assets/nitrogen-dewar-cc-by-sa.webp";
import { nitrogenDewarTitle } from "../mebiAirDistillation";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

export const mebiNitrogenDewarPhoto = {
  kind: "image",
  title: nitrogenDewarTitle,
  alt: "Sıvı azot için kullanılan metal Dewar kabının dolum bağlantısı. Yüzeyde beyaz kırağı, sağda yuvarlak gösterge ve çevrede renkli kollar görülüyor.",
  src: photo,
  width: 600,
  height: 400,
  assetSHA256: "6e399eb4df0a37db88f68b15e1281ef85006498da37d90e0755d8c99ab12293b",
} satisfies SourceQuestionFigureSpec;
