import snowshoe from "../../assets/snowshoes-atlas-ground-area.jpg";
import truck from "../../assets/haul-truck-ground-area.jpg";
import snowcat from "../../assets/snowcat-ground-area.jpg";
import { haulTruckPhotoTitle, snowshoePhotoTitle, snowVehiclePhotoTitle } from "../areaPressure";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

const photos = [
  {
    title: snowshoePhotoTitle,
    alt: "Kar üzerinde yan yana iki geniş çerçeveli kar ayakkabısı ve üstlerinde ayakkabı bağları.",
    asset: snowshoe,
    width: 469,
    height: 599,
    sha256: "6a493231eae2ce57e0111eaa0f2af8ef06a76665c262b54dd7ed8168541c3233",
    filename: "Atlas_snowshoes.jpg",
    revision: "806683779",
    credit: "Willmcw · Wikimedia Commons · Kaynak boyut",
    licence: { label: "Kamu malı", url: "https://commons.wikimedia.org/wiki/Commons:Licensing#Public_domain" },
  },
  {
    title: haulTruckPhotoTitle,
    alt: "Sergilenen çok büyük bir maden kamyonunun solda geniş, kalın dişli lastikleri görülüyor.",
    asset: truck,
    width: 800,
    height: 541,
    sha256: "fc83795154f5119c8f6304b9692e654b850ca4351e5425cde5ab82d7e52b7cdf",
    filename: "Liebherr_t282_1.jpg",
    revision: "1084555762",
    credit: "René Engel · Wikimedia Commons · 800 px, yeniden boyutlandırıldı",
    licence: { label: "CC BY-SA 3.0", url: "https://creativecommons.org/licenses/by-sa/3.0/" },
  },
  {
    title: snowVehiclePhotoTitle,
    alt: "Karlı zeminde turuncu bir aracın iki geniş paletinin alt sıraları karla temas ediyor.",
    asset: snowcat,
    width: 799,
    height: 599,
    sha256: "eae75e166bec7ecfd3c8ec4b2cbebf6ae09c407299c551fcb154fac28ac7839e",
    filename: "LMC1500.jpg",
    revision: "1145795623",
    credit: "Melensdad · Wikimedia Commons · Kaynak boyut",
    licence: { label: "CC BY 2.5", url: "https://creativecommons.org/licenses/by/2.5/" },
  },
] as const;

export const areaPressurePhotos = photos.map(({ title, alt, asset, width, height, sha256, filename, revision, ...attribution }) => {
  const figure = { kind: "image", title, alt, src: asset, width, height, assetSHA256: sha256 } satisfies SourceQuestionFigureSpec;
  const url = `https://commons.wikimedia.org/w/index.php?title=File:${filename}&oldid=${revision}`;
  return [title, { figure, url, ...attribution }] as const;
});
