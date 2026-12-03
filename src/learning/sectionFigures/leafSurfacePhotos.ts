import stomata from "../../assets/tradescantia-stomata-cc-by.webp";
import stem from "../../assets/impatiens-stem-hair-cc-by.webp";
import glandular from "../../assets/capsicum-glandular-hairs-cc-by.webp";
import root from "../../assets/arabidopsis-root-hairs-cc-by.webp";
import { glandularHairTitle, rootHairTitle, stemHairTitle, stomataPhotoTitle } from "../leafSurfaceObservations";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

type Photo = {
  url: string;
  credit: string;
  figure: Extract<SourceQuestionFigureSpec, { kind: "image" }>;
};

const photos: Photo[] = [
  {
    url: "https://commons.wikimedia.org/wiki/File:Stomata_of_Tradescantia_spathacea_leaves.jpg",
    credit: "Trương Minh Khải · 400× özgün fotoğraf",
    figure: {
      kind: "image", title: stomataPhotoTitle, src: stomata, width: 880, height: 878,
      assetSHA256: "f8637d91d5b5ce302397dac2aa000342054b51ccdc3d3aebbc69479bc9d1aa0b",
      alt: "Tradescantia spathacea yaprak yüzeyinde iki stoma. Her stomada yeşil tanecikli iki bekçi hücresi koyu bir açıklığı çevreler. Çevrede daha geniş, çokgen epidermis hücreleri vardır.",
    },
  },
  {
    url: "https://commons.wikimedia.org/wiki/File:Impatiens_glandulifera_trichome_from_a_stem_peel.jpg",
    credit: "Alexander Abair · gövde yüzeyi mikrografı",
    figure: {
      kind: "image", title: stemHairTitle, src: stem, width: 880, height: 662,
      assetSHA256: "579c2139ad16a9134759e1d7a524260da0b1f36adc5a1f510d28e77e41fe7b75",
      alt: "Gövde yüzeyinden ayrılan kıvrık bir tüyün boyunca bir dizi hücre ve aralarındaki enine çeperler görülür.",
    },
  },
  {
    url: "https://commons.wikimedia.org/wiki/File:Capsicum_eshbaughii_glandular_trichomes.jpg",
    credit: "Richard Blood · yaprak makro fotoğrafı",
    figure: {
      kind: "image", title: glandularHairTitle, src: glandular, width: 880, height: 609,
      assetSHA256: "fd68e5059301dfbcab9f77c021d8bdfda46468dd026bead375a540196bef1347",
      alt: "Yeşil biber yaprağının yüzeyinde ve damarlarının çevresinde çok sayıda beyazımsı ince salgı tüyü dışa uzanır.",
    },
  },
  {
    url: "https://commons.wikimedia.org/wiki/File:Arabidopsis_root_hairs.jpg",
    credit: "G Lens Microscopist, Megan Gerber · floresan mikrograf",
    figure: {
      kind: "image", title: rootHairTitle, src: root, width: 880, height: 706,
      assetSHA256: "5ab80b7d8508706bb4752d50ed866cea93ca09778f928aa2d2ea9f69b2aace7e",
      alt: "Mavi Arabidopsis kökünün ucu sağ altta. Uzun ince emici tüyler kökün daha gerideki yan yüzeylerinden çıkar. Ölçek çubuğu 200 mikrometredir.",
    },
  },
];

export const leafSurfacePhotos = new Map(photos.map(photo => [photo.figure.title, {
  ...photo,
  credit: `${photo.credit} · 880 px WebP`,
  licence: { label: "CC BY 4.0", url: "https://creativecommons.org/licenses/by/4.0/" },
}]));
