import aristotle from "../../assets/mebi-portrait-aristotle.webp";
import boyle from "../../assets/mebi-portrait-boyle.webp";
import democritus from "../../assets/mebi-portrait-democritus.webp";
import empedocles from "../../assets/mebi-portrait-empedocles.webp";
import jabir from "../../assets/mebi-portrait-jabir.webp";
import lavoisier from "../../assets/mebi-portrait-lavoisier.webp";
import razi from "../../assets/mebi-portrait-razi.webp";
import { chemistryHistoryPortraits } from "../chemistryHistoryPortraits";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

const images = {
  empedocles: { src: empedocles, width: 346, height: 500, assetSHA256: "fd4648235e1bb0ac945f8e21c720213af96b8ca1a74a81903dd4a1b31b00ea35" },
  democritus: { src: democritus, width: 442, height: 500, assetSHA256: "1e0538a86dfaaf4f65911b15e419aa5ec2d511a1e250d30a72c14929f7be385f" },
  aristotle: { src: aristotle, width: 374, height: 500, assetSHA256: "7f857f2f5d227f8b4a9cb75bbb14a0cc5ab887854a6f0696af6af2593f3c9223" },
  jabir: { src: jabir, width: 371, height: 500, assetSHA256: "0969acc639f24e6cfb74c5a2ef34420b79598f0231a071d13e19280302365b5c" },
  razi: { src: razi, width: 351, height: 500, assetSHA256: "fca3cafe776aba12700f215dfc3bd2248842d18e98a351e90426c593d6c3bc98" },
  boyle: { src: boyle, width: 396, height: 500, assetSHA256: "db78151c1d40104e39ef5c1ca03d4a2179ac53ea568a80abd0f13f36d9ffb518" },
  lavoisier: { src: lavoisier, width: 349, height: 500, assetSHA256: "5921539680fe71319fa63ff2f83d1357dbaf29a0da3b4357f2a3908b8b4dc198" },
} as const;

export const chemistryHistoryPortraitImages = new Map(chemistryHistoryPortraits.map((portrait) => {
  const figure = {
    kind: "image", title: portrait.name, alt: portrait.description, ...images[portrait.id],
  } satisfies SourceQuestionFigureSpec;

  return [portrait.name, {
    figure,
    url: portrait.source,
    credit: portrait.credit + " · Boyutlandırılmış WebP",
    licence: portrait.licence,
  }] as const;
}));
