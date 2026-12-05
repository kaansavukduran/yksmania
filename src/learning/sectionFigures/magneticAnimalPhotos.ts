import robin from "../../assets/magnetic-animal-robin.jpg";
import turtle from "../../assets/magnetic-animal-turtle.jpg";
import bee from "../../assets/magnetic-animal-bee.jpg";
import monarch from "../../assets/magnetic-animal-monarch.jpg";
import pigeon from "../../assets/magnetic-animal-pigeon.jpg";
import stork from "../../assets/magnetic-animal-stork.jpg";
import { animalPhotoSource, magneticAnimals } from "../magneticAnimals";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

const assets = { robin, turtle, bee, monarch, pigeon, stork };

export const magneticAnimalPhotos = magneticAnimals.map(animal => {
  const figure = {
    kind: "image",
    title: animal.title,
    alt: animal.alt,
    src: assets[animal.key],
    width: animal.width,
    height: animal.height,
    assetSHA256: animal.sha256,
  } satisfies SourceQuestionFigureSpec;
  return [animal.title, {
    figure,
    url: animalPhotoSource(animal.file, animal.revision),
    credit: `${animal.author} · Wikimedia Commons · 640 px, yeniden boyutlandırıldı`,
    licence: { label: animal.licence[0], url: animal.licence[1] },
  }] as const;
});
