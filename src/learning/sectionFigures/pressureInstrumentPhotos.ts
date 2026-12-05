import aircraft from "../../assets/aircraft-altimeter-pd.jpg";
import mountain from "../../assets/wrist-altimeter-caseman.jpg";
import depth from "../../assets/diving-depth-display-pd.jpg";
import { airInstrumentPhotoTitle, mountainInstrumentPhotoTitle, waterInstrumentPhotoTitle } from "../pressureInstruments";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

const publicDomain = { label: "Kamu malı", url: "https://commons.wikimedia.org/wiki/Commons:Licensing#Public_domain" };

const photos = [
  {
    title: airInstrumentPhotoTitle,
    alt: "Uçağın altimetre kadranında üç ibre, rakamlar ve barometrik ayar penceresi var.",
    asset: aircraft,
    width: 800,
    height: 604,
    sha256: "c09fbc307f54affe8b0ba62e663649243c6d64703199068e3609c9b95246db2a",
    filename: "Aircraft_altimeter.JPG",
    revision: "1051600068",
    credit: "CambridgeBayWeather · Wikimedia Commons · 800 px, yeniden boyutlandırıldı",
    licence: publicDomain,
  },
  {
    title: mountainInstrumentPhotoTitle,
    alt: "Bilekteki dijital Suunto X-Lander saatin altimetre ekranında metre birimi görünüyor.",
    asset: mountain,
    width: 748,
    height: 599,
    sha256: "639a6ae8d25126d2345476dea5919a5a210ba7637ac50fbc0d22c57e6e98c84c",
    filename: "748px-Suunto-hoogtemeter.jpg",
    revision: "1258092115",
    credit: "Caseman · Wikimedia Commons · Kaynak boyut",
    licence: { label: "CC BY-SA 3.0", url: "https://creativecommons.org/licenses/by-sa/3.0/" },
  },
  {
    title: waterInstrumentPhotoTitle,
    alt: "Yuvarlak bir dalış göstergesinin dijital ekranında derinlik, süre ve sıcaklık alanları var.",
    asset: depth,
    width: 250,
    height: 250,
    sha256: "9588aa5d09ba1618552d4a2b5cb8de18aecf361834f15ced894be393d5c5466a",
    filename: "Depth_gauge.jpg",
    revision: "1201322572",
    credit: "Mark.murphy · Wikimedia Commons · Kaynak boyut",
    licence: publicDomain,
  },
] as const;

export const pressureInstrumentPhotos = photos.map(({ title, alt, asset, width, height, sha256, filename, revision, ...attribution }) => {
  const figure = { kind: "image", title, alt, src: asset, width, height, assetSHA256: sha256 } satisfies SourceQuestionFigureSpec;
  const url = `https://commons.wikimedia.org/w/index.php?title=File:${filename}&oldid=${revision}`;
  return [title, { figure, url, ...attribution }] as const;
});
