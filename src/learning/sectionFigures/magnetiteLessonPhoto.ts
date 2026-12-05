import photo from "../../assets/magnetite-rob-lavinsky-cc-by-sa.jpg";
import { magnetiteTitle } from "../magnetKinds";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

export const magnetiteLessonPhoto = {
  kind: "image",
  title: magnetiteTitle,
  alt: "Açık renkli kaya üzerinde koyu gri, parlak ve köşeli magnetit kristalleri.",
  src: photo,
  width: 686,
  height: 700,
  assetSHA256: "7fb1abadd2d09ed1b3ebb22b639b1f51250e484c89c1a53f1abcbefa3553381f",
} satisfies SourceQuestionFigureSpec;
