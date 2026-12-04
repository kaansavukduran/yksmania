import colonCrypts from "../../assets/epithelium-colon-crypts-cc-by.jpg";
import columnarCovering from "../../assets/epithelium-columnar-covering-cc0.jpg";
import { coveringEpitheliumTitle, secretoryEpitheliumTitle } from "../epithelialTissueEvidence";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

const crypts: Extract<SourceQuestionFigureSpec, { kind: "image" }> = {
  kind: "image",
  src: colonCrypts,
  title: secretoryEpitheliumTitle,
  width: 641,
  height: 768,
  assetSHA256: "61bea788035e6edb82e18206df837f3a90d765fdced4ba27d2890e5562d1b82d",
  alt: "Kalın bağırsak dokusunun mikroskop görüntüsü. Açık merkezleri olan koyu mor halkalar yan yana durur. Her halka bir bezin enine kesitidir.",
};

const covering: Extract<SourceQuestionFigureSpec, { kind: "image" }> = {
  kind: "image",
  src: columnarCovering,
  title: coveringEpitheliumTitle,
  width: 1069,
  height: 741,
  assetSHA256: "5585deedf0a6bd0c0430f14d3f8da62eb2ccfd9022bb4e07dd8b62965abf3f47",
  alt: "Rahmin iç yüzeyinden mikrograf. Üst kenardaki açık alanın altında sık dizilmiş uzun, koyu mor hücreler vardır. Daha aşağıda pembe bağ dokusu ve tek bir bez kesiti görülür.",
};

export const epithelialTissuePhotos = new Map([
  [secretoryEpitheliumTitle, {
    figure: crypts,
    url: "https://commons.wikimedia.org/wiki/File:Microscopic_Histological_Sample_of_the_Human_Colon.jpg",
    credit: "Taraali4 · Wikimedia Commons · Özgün JPEG",
    licence: { label: "CC BY 4.0", url: "https://creativecommons.org/licenses/by/4.0/" },
  }],
  [coveringEpitheliumTitle, {
    figure: covering,
    url: "https://commons.wikimedia.org/wiki/File:Histology_of_normal_simple_columnar_epithelium_of_the_endometrium.jpg",
    credit: "Mikael Häggström · Wikimedia Commons · Özgün JPEG",
    licence: { label: "CC0 1.0", url: "https://creativecommons.org/publicdomain/zero/1.0/" },
  }],
]);
