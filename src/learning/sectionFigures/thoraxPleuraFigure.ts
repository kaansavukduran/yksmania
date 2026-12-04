import type { El } from "./figureKit";
import { A, S, T, lead, mk } from "./biologyFigures060Kit";

const views = [
  { label: "Göğüste konum", detail: "Önden görünümde kişinin sağ akciğeri solda görünür. Kalbin önemli bir bölümü göğsün solundadır. Diyafram iki akciğerin altındadır." },
  { label: "Plevra yaprakları", detail: "Dış yaprak göğüs duvarının içini döşer. İç yaprak akciğer yüzeyini sarar. Aradaki çok ince sıvı filmi, yüzeylerin sürtünmesini azaltır." },
  { label: "Göğüs genişler", detail: "Göğüs duvarı dışa doğru hareket ederken plevra katmanları arasındaki mekanik bağ akciğerin genişlemesini destekler." },
];

export const thoraxPleuraFigure = mk({
  caption: "Akciğerlerin göğüsteki yerini ve plevra yapraklarını gösteren nitel model. İnce sıvı aralığı büyütülerek çizildi.",
  alt: "Önden görünümde iki akciğerin arasında kalp, altlarında diyafram vardır. Büyütülmüş kesitte göğüs duvarı ve akciğer arasında iki plevra yaprağı ile ince sıvı aralığı gösteriliyor.",
  h: 407,
  steps: views.map(({ label }) => label),
  draw: (_value, step) => {
    const els: El[] = [];
    if (step === 0) {
      els.push(
        S([[250, 117], [211, 74], [165, 80], [108, 146], [81, 221], [100, 278], [161, 267], [219, 252], [247, 198]], { tone: "b", fill: "b", bold: true }),
        S([[287, 117], [320, 84], [364, 92], [420, 165], [449, 242], [417, 276], [362, 267], [309, 246], [329, 197], [295, 181]], { tone: "c", fill: "c", bold: true }),
        S([[265, 198], [284, 172], [307, 181], [324, 221], [304, 266], [270, 250], [247, 220]], { tone: "warn", fill: "warn", bold: true }),
        S([[87, 324], [169, 299], [266, 287], [369, 303], [450, 324]], { tone: "a", open: true, bold: true }),
        T(118, 57, "Sağ akciğer", "e", { tone: "b", bold: true }),
        T(413, 65, "Sol akciğer", "w", { tone: "c", bold: true }),
        T(287, 216, "Kalp", "c", { tone: "warn", bold: true }),
        T(266, 363, "Diyafram", "c", { tone: "a", bold: true }),
      );
    } else {
      const shift = step === 1 ? 0 : 39;
      const outer: [number, number][] = [[173 - shift, 345], [142 - shift, 268], [131 - shift, 166], [171 - shift, 74]];
      const inner: [number, number][] = [[198 - shift, 345], [166 - shift, 268], [155 - shift, 166], [196 - shift, 74]];
      els.push(
        S([[138 - shift, 342], [111 - shift, 271], [100 - shift, 163], [144 - shift, 77]], { tone: "a", open: true, bold: true }),
        S(outer, { tone: "b", open: true, bold: true }),
        S(inner, { tone: "c", open: true, bold: true }),
        S([inner[3], inner[2], inner[1], inner[0], [292, 334], [357, 301], [401, 225], [389, 142], [295, 81]], { tone: "c", fill: "c" }),
        ...lead(outer[3][0], outer[3][1], 267, 51, "Dış yaprak", "b", true),
        ...lead(inner[3][0], inner[3][1], 304, 102, "İç yaprak", "c", true),
        ...lead(179 - shift, 319, 217, 367, "Sıvı filmi", "a", true),
        T(282, 222, "Akciğer", "c", { tone: "c", bold: true }),
        T(43, 371, "Göğüs duvarı", "e", { tone: "a", bold: true }),
      );
      if (step === 2) {
        els.push(A(104, 174, 40, 174, "warn", { bold: true }));
        els.push(A(234, 198, 178, 198, "warn", { bold: true }));
      }
    }
    return { els, readout: [views[step].detail] };
  },
});
