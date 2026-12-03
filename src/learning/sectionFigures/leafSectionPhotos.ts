import whole from "../../assets/lilac-leaf-cross-section-cc0.webp";
import bundle from "../../assets/lilac-leaf-vascular-bundle-cc0.webp";
import { lilacSectionTitle, lilacVascularTitle } from "../leafSectionEvidence";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

type LeafSectionPhoto = {
  url: string;
  credit: string;
  figure: Extract<SourceQuestionFigureSpec, { kind: "image" }>;
};
const owner = "Berkshire Community College Bioscience Image Library";
const observations: LeafSectionPhoto[] = [
  {
    url: "https://commons.wikimedia.org/wiki/File:Mesophyte_leaf_Syringia_(34850169936).jpg",
    credit: `${owner} · 100×, kırpılmış 920 px WebP`,
    figure: {
      kind: "image", src: whole, title: lilacSectionTitle, width: 920, height: 275,
      assetSHA256: "9a054f4bf662b8fe438564457016cf785db4f52d832e3baadd6f956ce153e975",
      alt: "Leylak yaprağı enine kesitinde üst epidermisin hemen altında sık uzun hücreler vardır. Bunların aşağısında hücreler arasında daha iri hava boşlukları görülür. Kalın orta bölümde ana damar seçilir.",
    },
  },
  {
    url: "https://commons.wikimedia.org/wiki/File:Vascular_bundle_in_mesophyte_leaf_Syringia_(34850170846).jpg",
    credit: `${owner} · 400×, 180° çevrilmiş 920 px WebP`,
    figure: {
      kind: "image", src: bundle, title: lilacVascularTitle, width: 920, height: 518,
      assetSHA256: "08e5547b0ac07a0785ae82bc311b83062a7c5d6d9b82b9db6fc8d2aadc2a39fe",
      alt: "Büyütülmüş leylak damarında üst kısma komşu kırmızı boyalı, açık lümenli ksilem elemanları görülür. Floemin hücreleri daha aşağıdaki bölgede toplanır.",
    },
  },
];
export const leafSectionPhotos = new Map(observations.map(photo => [photo.figure.title, {
  ...photo,
  licence: { label: "CC0 1.0", url: "https://creativecommons.org/publicdomain/zero/1.0/" },
}]));
