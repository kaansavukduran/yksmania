import compactBone from "../../assets/compact-bone-micrograph-cc-by-sa.jpg";
import { compactBoneMicrographTitle } from "../boneObservationEvidence";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

const figure: Extract<SourceQuestionFigureSpec, { kind: "image" }> = {
  kind: "image",
  src: compactBone,
  title: compactBoneMicrographTitle,
  width: 2048,
  height: 1536,
  assetSHA256: "cff6f1c8a2885226cfb599d861a9edaae566e4eb29edf92b0fd01d13fea685a6",
  alt: "Sık kemiğin mikroskop görüntüsü. Ortadaki geniş açık renkli boşluğu saran katmanlar halka oluşturur. Katmanlar arasında küçük koyu boşluklar görülür.",
};

export const compactBonePhotos = new Map([[compactBoneMicrographTitle, {
  figure,
  url: "https://commons.wikimedia.org/wiki/File:Compact_bone.jpg",
  credit: "Echinaceapallida · Wikimedia Commons · Özgün JPEG",
  licence: { label: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/" },
}]]);
