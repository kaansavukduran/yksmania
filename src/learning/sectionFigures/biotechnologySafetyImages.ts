import biohazardSymbol from "../../assets/biohazard-symbol-pd.svg?no-inline";
import { biohazardSymbolTitle } from "../biotechnologyUsesEvidence";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

const sourceURL = "https://commons.wikimedia.org/wiki/File:Biohazard_symbol.svg";
const figure: Extract<SourceQuestionFigureSpec, { kind: "image" }> = {
  kind: "image",
  title: biohazardSymbolTitle,
  src: biohazardSymbol,
  width: 512,
  height: 512,
  alt: "Biyolojik tehlike sembolü. Ortadaki halkayı çevreleyen üç koyu, kıvrımlı kol dışa doğru açılıyor.",
  assetSHA256: "ae18e5cc74e5d150adef97a08fb8d094f027e5ea788ceab7a95e5db54ebb9830",
};

export const biotechnologySafetyImages = new Map([[biohazardSymbolTitle, {
  figure,
  url: sourceURL,
  credit: "Silsor · Wikimedia Commons",
  licence: { label: "Kamu malı", url: `${sourceURL}#Licensing` },
}]]);
