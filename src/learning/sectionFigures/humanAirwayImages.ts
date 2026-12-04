import sleepingAstronaut from "../../assets/sleep-nasa-sts085-327-026.jpg";
import humanLungs from "../../assets/lungs-nih-bioart-231.png";
import humanTrachea from "../../assets/trachea-masson-cc-by-sa.jpg";
import lungEmphysema from "../../assets/lung-emphysema-histology-cc0.jpg";
import pneumoniaRadiograph from "../../assets/pneumonia-child-radiograph-cc-by-sa.png";
import { emphysemaMicroscopyTitle, lungBranchingTitle, pneumoniaRadiographTitle, sleepBreathingTitle, tracheaMicroscopyTitle } from "../humanAirwayEvidence";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

const sleepFigure: Extract<SourceQuestionFigureSpec, { kind: "image" }> = {
  kind: "image",
  title: sleepBreathingTitle,
  src: sleepingAstronaut,
  width: 4340,
  height: 2808,
  assetSHA256: "ad08374f5bde4bebe87c64535ce429d2afb2be4c703e3d6fb5cfc005d30f5cc7",
  alt: "Astronot Bjarni Tryggvason, Discovery mekiğinin içinde gözleri kapalı uyuyor. Gövdesini mavi bir kayış sarıyor.",
};

const lungsFigure: Extract<SourceQuestionFigureSpec, { kind: "image" }> = {
  kind: "image",
  title: lungBranchingTitle,
  src: humanLungs,
  width: 1238,
  height: 1645,
  assetSHA256: "764e56aad92f3e7af76585ec95c6820a0f0a78a5c1fd57bf32f56eb5c1999be5",
  alt: "Gırtlağın altında halkalı soluk borusu iki ana bronşa ayrılıyor. Dallar iki akciğerin içine doğru incelip çoğalıyor.",
};

const tracheaFigure: Extract<SourceQuestionFigureSpec, { kind: "image" }> = {
  kind: "image",
  title: tracheaMicroscopyTitle,
  src: humanTrachea,
  width: 1114,
  height: 700,
  assetSHA256: "3a0e3bf7566b2aaf93ec800580d888fda4f9e6706b28ee523d2f49c41dae6cef",
  alt: "Hava yolu üstte. İnce sarı sil tabakasının altında C silli hücre, G goblet hücresini işaretliyor. B altta bazal hücreyi, BM epitelin altındaki bazal zarı gösteriyor.",
};

const emphysemaFigure: Extract<SourceQuestionFigureSpec, { kind: "image" }> = {
  kind: "image",
  title: emphysemaMicroscopyTitle,
  src: lungEmphysema,
  width: 1104,
  height: 1136,
  assetSHA256: "aacc6cf69d7a3ee7d4cea2cf7c75a147d831c0467a1a281f48a500fa8d49254a",
  alt: "Akciğer doku kesitinde ince pembe duvarlar geniş, açık renkli hava boşluklarını çevreliyor. Bazı duvarlar kesintili, komşu hava boşlukları birleşiyor.",
};

const pneumoniaFigure: Extract<SourceQuestionFigureSpec, { kind: "image" }> = {
  kind: "image",
  title: pneumoniaRadiographTitle,
  src: pneumoniaRadiograph,
  width: 875,
  height: 859,
  assetSHA256: "a3533480f3428c8d3928c60269db04aac2a35dca0ee3bb35b6a6a8b446461f3a",
  alt: "Önden siyah beyaz göğüs görüntüsü. Görüntünün solundaki kırmızı ok, hastanın sağ akciğerinin orta bölümünde daha açık renkli bir alanı gösteriyor.",
};

export const humanAirwayImages = new Map([
  [sleepBreathingTitle, {
    figure: sleepFigure,
    url: "https://commons.wikimedia.org/wiki/File:Payload_specialist_Bjarni_V._Tryggvason_sleeps_on_the_Space_Shuttle_Discovery%27s_mid-deck_floor.jpg",
    credit: "NASA · STS085-327-026 görev fotoğrafı",
    licence: { label: "Kamu malı", url: "https://www.nasa.gov/nasa-brand-center/images-and-media/" },
  }],
  [lungBranchingTitle, {
    figure: lungsFigure,
    url: "https://bioart.niaid.nih.gov/bioart/231",
    credit: "NIAID · Ryan Kissinger, insan akciğerleri çizimi",
    licence: { label: "Kamu malı", url: "https://commons.wikimedia.org/wiki/File:Human_Lungs_(NIH_BioArt_231_-_630892).png" },
  }],
  [tracheaMicroscopyTitle, {
    figure: tracheaFigure,
    url: "https://commons.wikimedia.org/wiki/File:Masson%27s_trichrome_staining_of_the_Human_trachea.jpg",
    credit: "John.devos · İnsan soluk borusu mikrografı",
    licence: { label: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/" },
  }],
  [emphysemaMicroscopyTitle, {
    figure: emphysemaFigure,
    url: "https://commons.wikimedia.org/wiki/File:Histopathology_of_emphysema.jpg",
    credit: "Mikael Häggström · Amfizem mikrografı",
    licence: { label: "CC0 1.0", url: "https://creativecommons.org/publicdomain/zero/1.0/" },
  }],
  [pneumoniaRadiographTitle, {
    figure: pneumoniaFigure,
    url: "https://commons.wikimedia.org/wiki/File:RtPneuKidMark.png",
    credit: "James Heilman · Anonim çocuk göğüs görüntüsü",
    licence: { label: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/" },
  }],
]);
