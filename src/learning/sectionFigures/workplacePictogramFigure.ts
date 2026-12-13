import bomb from "../../assets/ghs01-osha.webp";
import flame from "../../assets/ghs02-osha.webp";
import oxidizer from "../../assets/ghs03-osha.webp";
import compressedGas from "../../assets/ghs04-osha.webp";
import corrosion from "../../assets/ghs05-osha.webp";
import skull from "../../assets/ghs06-osha.webp";
import warning from "../../assets/ghs07-osha.webp";
import health from "../../assets/ghs08-osha.webp";
import environment from "../../assets/ghs09-osha.webp";
import { workplacePictograms, workplacePictogramsSource } from "../workplacePictograms";
import { txt, v, type FigureDef } from "./figureKit";
import { pad } from "./physicsFigures058Kit";

export const workplaceImages = {
  GHS01: bomb,
  GHS02: flame,
  GHS03: oxidizer,
  GHS04: compressedGas,
  GHS05: corrosion,
  GHS06: skull,
  GHS07: warning,
  GHS08: health,
  GHS09: environment,
} as const;

export const workplacePictogramFigure: FigureDef = {
  caption: "İşaretleri sırayla aç. Kırmızı çerçevenin içindeki biçimi ve temsil ettiği tehlikeyi karşılaştır.",
  alt: "Beyaz zeminde kırmızı elmas çerçeveli resmî GHS işareti. Seçili biçim, tehlike ve açıklaması şeklin altında yazılıdır.",
  source: { label: "OSHA · Kamu malı piktogramlar", url: workplacePictogramsSource },
  steps: workplacePictograms.map(({ name }) => name),
  maxHeight: 250,
  draw: (_value, step) => {
    const { code, name, shape, meaning, sample } = workplacePictograms[step];
    return {
      els: [
        { k: "image", a: v(2.65, 0.69), b: v(5.35, 3.39), src: workplaceImages[code] },
        txt(v(4, 0.22), code, "c", { bold: true }),
        ...pad(0, 3.75, 8, -0.1),
      ],
      readout: [`${name}. ${shape}.`, meaning, sample],
    };
  },
};
