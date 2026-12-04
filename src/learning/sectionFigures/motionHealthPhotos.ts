import clavicle from "../../assets/clavicle-fracture-example-cc-by-sa.png";
import running from "../../assets/running-step-cc-by-sa.jpg";
import swimming from "../../assets/swimming-stroke-public-domain.jpg";
import { claviclePhotoTitle, movementExamplesTitle, runningObservationTitle, swimmingObservationTitle } from "../motionHealthEvidence";
import { outdoorMovementTitle } from "../outdoorMovementEvidence";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";
import { nervousSystemObservationPhotos } from "./nervousSystemObservationPhotos";

const clavicleFigure: Extract<SourceQuestionFigureSpec, { kind: "image" }> = {
  kind: "image",
  title: claviclePhotoTitle,
  src: clavicle,
  width: 578,
  height: 307,
  assetSHA256: "7b2deda91840d4de939461ca504e112457ddfd8f1fef5f7df81ec6e1c3898668",
  alt: "Omuz radyografisinde köprücük kemiğinin parlak hattı ortada kesilir. İki parça bu noktada farklı yüksekliklerde görünür.",
};

const runningFigure: Extract<SourceQuestionFigureSpec, { kind: "image" }> = {
  kind: "image",
  title: runningObservationTitle,
  src: running,
  width: 1837,
  height: 1091,
  assetSHA256: "072cacee7a9c8bdccfefed207459778c0a6104c8294cdc15af13825fc5cd5be1",
  alt: "Yan yana koşan iki kişinin bacakları görünür. İkisinde de öndeki ayak yere yakın, arkadaki ayak geriye ve yukarı kalkmıştır.",
};

const swimmingFigure: Extract<SourceQuestionFigureSpec, { kind: "image" }> = {
  kind: "image",
  title: swimmingObservationTitle,
  src: swimming,
  width: 2136,
  height: 1603,
  assetSHA256: "0a39f583fdecbb4c3ae6c562e6d57ac6db7e1e279938dfb4c9deae2a8237aa12",
  alt: "Su altından çekilmiş fotoğrafta yüzücünün bir kolu öne uzanır, diğeri gövdenin yanında kalır. İki bacak farklı yüksekliklerdedir.",
};

const walking = nervousSystemObservationPhotos.get(outdoorMovementTitle)!;

export const motionHealthPhotos = new Map([
  [claviclePhotoTitle, {
    figure: clavicleFigure,
    url: "https://commons.wikimedia.org/wiki/File:Clavicle_Pre-op.png",
    credit: "Bentplate · Wikimedia Commons · Özgün PNG",
    licence: { label: "CC BY-SA 3.0", url: "https://creativecommons.org/licenses/by-sa/3.0/" },
  }],
  [movementExamplesTitle, {
    ...walking,
    figure: { ...walking.figure, title: movementExamplesTitle },
  }],
  [runningObservationTitle, {
    figure: runningFigure,
    url: "https://commons.wikimedia.org/wiki/File:Jogging_couple_-_legs.jpg",
    credit: "Ed Yourdon · Wikimedia Commons · Özgün JPEG",
    licence: { label: "CC BY-SA 2.0", url: "https://creativecommons.org/licenses/by-sa/2.0/" },
  }],
  [swimmingObservationTitle, {
    figure: swimmingFigure,
    url: "https://commons.wikimedia.org/wiki/File:U.S._Navy_retired_Parachute_Rigger_3rd_Class_Michael_Johnson_works_out_with_the_freestyle_stroke_during_Wounded_Warriors_swim_practice_at_Scott_Pool_121114-F-ZB240-0745.jpg",
    credit: "Staff Sgt. Mike Meares · U.S. Air Force · Özgün JPEG",
    licence: { label: "Kamu malı", url: "https://creativecommons.org/publicdomain/mark/1.0/" },
  }],
]);
