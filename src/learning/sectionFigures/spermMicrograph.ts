import sperm from "../../assets/reproduction-human-sperm-public-domain.webp";
import { spermMicrographTitle } from "../spermControlObservation";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

const figure: Extract<SourceQuestionFigureSpec, { kind: "image" }> = {
  kind: "image", title: spermMicrographTitle, src: sperm, width: 451, height: 406,
  assetSHA256: "b89bd975ba6d2f1e87f5d3ab8eba66b1d7e146aa20d155e2f6e49acc070b49ae",
  alt: "Taramalı elektron mikroskobunda oval başlı ve uzun ince kuyruklu sperm hücreleri. Sol alttaki beyaz ölçek çizgisi 22 mikrometreyi gösteriyor.",
};

export const spermMicrograph = {
  figure,
  url: "https://commons.wikimedia.org/wiki/File:Spermatozoa-human-1000x.jpg",
  credit: "Wikimedia Commons · Kamu malı · 451 px WebP",
};
