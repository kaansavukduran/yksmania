import waterPhoto from "../../assets/optics-furzton-lake-reflection.jpg";
import { reflectionWavefrontPhotoTitle } from "../mebiReflectionWavefront";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

const figure: Extract<SourceQuestionFigureSpec, { kind: "image" }> = {
  kind: "image",
  title: reflectionWavefrontPhotoTitle,
  src: waterPhoto,
  width: 960,
  height: 720,
  assetSHA256: "a947ab8209c21e582538f469ab997555b4fe8d3c62ce3cce9d812580dc84efee",
  alt: "Göl kıyısındaki ağaçlar suya yansıyor. Sağda ilerleyen kuşun arkasında iki yana açılan küçük dalga izleri görünüyor.",
};

export const reflectionWavefrontPhoto = {
  figure,
  url: "https://commons.wikimedia.org/wiki/File:Time_for_reflection,_Furzton_Lake_(geograph_2768969).jpg",
  credit: "Malcolm Campbell · Geograph · Wikimedia Commons · 960 px",
  licence: { label: "CC BY-SA 2.0", url: "https://creativecommons.org/licenses/by-sa/2.0/" },
};
