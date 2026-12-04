import { R, S, T, L, mk } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

const lobe: [number, number][] = [[264, 100], [248, 91], [239, 105], [229, 132], [232, 163], [246, 174], [262, 164]];

export const thymusLocationFigure = mk({
  caption: "Önden göğüs şeması. Akciğerlerin arasındaki timüsün nitel büyüklüğünü iki yaş döneminde karşılaştır. Çizim bir ölçüm içermez.",
  alt: "Soluk borusunun altında iki yanda akciğerler var. Göğsün üst orta bölümünde iki loblu timüs vurgulanır. İkinci adımda timüs daha küçük görünür.",
  h: 295,
  steps: ["Çocukluk", "Yetişkinlik"],
  draw: (_value, step) => {
    const scale = step === 0 ? 1 : 0.62;
    const lobes = [1, -1].map(sign => lobe.map(([x, y]): [number, number] => [264 + sign * (x - 264) * scale, 127 + (y - 127) * scale]));
    const els: El[] = [
      R(247, 20, 281, 75, { tone: "muted", fill: "muted" }),
      S([[224, 59], [194, 49], [167, 67], [135, 116], [123, 177], [133, 232], [161, 255], [196, 247], [219, 217], [228, 159], [224, 96]], { tone: "muted", fill: "muted" }),
      S([[304, 59], [334, 49], [361, 67], [393, 116], [405, 177], [395, 232], [367, 255], [332, 247], [309, 217], [300, 159], [304, 96]], { tone: "muted", fill: "muted" }),
      L(264, 59, 264, 266, { tone: "ink", dash: true, thin: true }),
      ...lobes.map(points => S(points, { tone: "c", fill: "c", bold: true })),
      L(264 + 34 * scale, 127, 385, 91, { tone: "c", thin: true }),
      T(403, 90, "Timüs", "e", { tone: "c", bold: true }),
      T(167, 185, "Akciğer", "c", { bold: true }),
      T(360, 185, "Akciğer", "c", { bold: true }),
    ];
    return { els, readout: [step === 0
      ? "Timüs, akciğerlerin arasında ve göğüs kemiğinin arkasındadır. T hücrelerinin olgunlaşmasına katkı verir."
      : "Etkin timüs dokusu yaşla genellikle azalır. Çizim, yerin aynı kaldığını ve dokunun küçüldüğünü gösterir."] };
  },
});
