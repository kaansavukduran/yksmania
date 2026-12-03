import halite from "../../assets/mebi-crystal-halite-cc-by-sa.webp";
import diamond from "../../assets/mebi-crystal-diamond-cc-by-sa.webp";
import sugar from "../../assets/mebi-crystal-sugar-cc-by-sa.webp";
import gold from "../../assets/mebi-crystal-gold-cc-by-sa.webp";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";
import { crystalPhotoLicence, crystalSamples, crystalSourceURL } from "../mebiCrystalSamples";

const sources = [
  { src: halite, height: 371, assetSHA256: "b455da7d787f1e1891d195f63c239f980e4f145e3acdf5f1549b61a2b1584391" },
  { src: diamond, height: 420, assetSHA256: "9a4f9ff616f1bb613bc179e50ab099a6b88fb9e30f46d89c1b2a3ab6a5361811" },
  { src: sugar, height: 350, assetSHA256: "a3f2f384b10e805cac93511af450b68542cf46c7bb17146b00c604bb9d42de4d" },
  { src: gold, height: 362, assetSHA256: "ba9492fe396d9185a8ba655207b11905fd9d182e53a6351a838b578d6e873d9c" },
] as const;

export const mebiCrystalPhotos = new Map(crystalSamples.map((sample, index) => {
  const figure = { kind: "image", title: sample.title, alt: sample.observed, width: 560, ...sources[index] } satisfies SourceQuestionFigureSpec;
  return [sample.title, {
    figure,
    url: crystalSourceURL(sample),
    credit: `${sample.author} · Wikimedia Commons · 560 px WebP`,
    licence: { label: "CC BY-SA 4.0", url: crystalPhotoLicence },
  }] as const;
}));
