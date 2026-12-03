import { embryoDevelopment, pollenDevelopment } from "../gametophyteDevelopment";
import { A, C, L, S, T, lead, mk } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

const two = [175, 354];
const four = [80, 204, 328, 452];

export const pollenDevelopmentFigure = mk({
  caption: "Polen gelişimi şeması tek bir ana hücrenin ürünlerini izler. Adımlar arasında kromozom takımını ve hücre sayısını ayrı oku.",
  alt: "Başçığın dört kesesinden biri ve bir ana hücre. Mayoz I sonrasında iki, mayoz II sonrasında dört mikrospor. Son adımda dört polen tanesinin her birinde tüp ve generatif hücre çizilir.",
  h: 366,
  steps: pollenDevelopment.map(entry => entry.title),
  draw: (_value, step) => {
    const entry = pollenDevelopment[step];
    const els: El[] = [];
    if (step === 0) {
      for (const [x, y] of [[101, 104], [163, 104], [101, 182], [163, 182]]) {
        els.push(C(x, y, 26, { tone: "c", fill: "c" }));
      }
      els.push(T(130, 235, "Başçık kesiti", "c", { bold: true }));
      els.push(A(198, 126, 290, 126, "muted", { bold: true }));
      els.push(C(379, 126, 62, { tone: "b", fill: "b" }), C(379, 126, 19, { tone: "b", bold: true }));
      els.push(T(379, 226, "Ana hücre (2n)", "c", { tone: "b", bold: true }));
      return { els, readout: [entry.detail] };
    }
    const positions = entry.count === 2 ? two : four;
    for (const x of positions) {
      const pollen = step === 3;
      els.push(C(x, 138, 44, { tone: "b", fill: "b", bold: true }));
      els.push(C(x - (pollen ? 14 : 0), 138, 8, { tone: "ink", fill: "ink" }));
      if (pollen) {
        els.push(C(x + 16, 150, 12, { tone: "warn", fill: "warn" }), C(x + 16, 150, 4, { tone: "ink", fill: "ink" }));
      }
      els.push(T(x, 210, entry.ploidy, "c", { tone: "b", bold: true }));
    }
    els.push(T(266, 57, step === 3 ? "4 polen tanesi" : step === 2 ? "4 mikrospor" : "2 mayoz ürünü", "c", { bold: true }));
    if (step === 3) {
      els.push(C(110, 263, 6, { tone: "ink", fill: "ink" }), T(128, 264, "Tüp hücresi çekirdeği", "e"));
      els.push(C(110, 306, 10, { tone: "warn", fill: "warn" }), T(128, 307, "Generatif hücre", "e"));
    }
    return { els, readout: [entry.detail] };
  },
});

const pair = [[154, 92], [154, 277]];
const quad = [[126, 92], [181, 92], [126, 277], [181, 277]];
const eight = [
  [121, 91], [187, 91], [154, 69], [154, 127],
  [121, 277], [187, 277], [154, 301], [154, 241],
];

export const embryoDevelopmentFigure = mk({
  caption: "Tohum taslağındaki gelişim modeli diploit ana hücreden, tipik yedi hücreli ve sekiz çekirdekli embriyo kesesine ilerler.",
  alt: "Büyük bir tohum taslağının içinde ana hücre, mayozla oluşan dört megaspor ve bunlardan kalan biri gösterilir. Sonra iki, dört ve sekiz çekirdek çizilir. Son adımda yumurta ile sinerjitler alttaki mikropil açıklığına yakın, antipodlar karşıda, iki polar çekirdek ortada.",
  h: 370,
  steps: embryoDevelopment.map(entry => entry.title),
  draw: (_value, step) => {
    const state = embryoDevelopment[step];
    const els: El[] = [
      S([[141, 335], [121, 335], [74, 278], [54, 170], [69, 68], [153, 28], [237, 66], [252, 170], [233, 277], [187, 335], [167, 335]], { tone: "b", open: true, bold: true }),
      L(154, 340, 154, 352, { tone: "b", thin: true }), T(176, 353, "Mikropil", "e", { tone: "b" }),
      T(292, 52, "Tohum taslağı", "e", { bold: true }),
    ];
    if (step === 0 || step === 1) {
      const positions = step === 0 ? [199] : [126, 167, 208, 249];
      positions.forEach((y, index) => {
        const fading = step === 1 && index !== 0;
        els.push(C(154, y, step === 0 ? 41 : 17, { tone: fading ? "muted" : "a", fill: fading ? "muted" : "a", dash: fading }));
        els.push(C(154, y, 6, { tone: fading ? "muted" : "ink", fill: fading ? "muted" : "ink" }));
      });
      els.push(T(290, 189, step === 0 ? "Ana hücre (2n)" : "Dört ürün (n)", "e", { tone: "a", bold: true }));
    } else if (step === 6) {
      for (const [x, y] of [[120, 91], [188, 91], [154, 132]]) els.push(C(x, y, 21, { tone: "a" }), C(x, y, 6, { tone: "ink", fill: "ink" }));
      for (const [x, y] of [[104, 266], [204, 266], [154, 306]]) els.push(C(x, y, 22, { tone: x === 154 ? "warn" : "c" }), C(x, y, 6, { tone: "ink", fill: "ink" }));
      els.push(C(154, 199, 37, { tone: "a" }), C(139, 199, 6, { tone: "ink", fill: "ink" }), C(169, 199, 6, { tone: "ink", fill: "ink" }));
      els.push(...lead(188, 91, 290, 112, "3 antipod", "a"));
      els.push(...lead(169, 199, 290, 182, "2 polar çekirdek", "a"));
      els.push(...lead(204, 266, 290, 255, "2 sinerjit", "c"));
      els.push(...lead(154, 306, 290, 300, "Yumurta", "warn"));
    } else {
      els.push(S([[154, 53], [203, 77], [219, 176], [190, 311], [154, 326], [116, 311], [88, 174], [105, 77]], { tone: "a" }));
      const nuclei = step === 2 ? [[154, 195]] : step === 3 ? pair : step === 4 ? quad : eight;
      for (const [x, y] of nuclei) els.push(C(x, y, 9, { tone: "ink", fill: "ink" }));
      els.push(T(291, 167, `${state.nuclei} çekirdek (n)`, "e", { tone: "a", bold: true }));
      els.push(T(291, 204, "Bir hücre", "e"));
    }
    return { els, readout: [state.detail, `${state.cells} hücre, ${state.nuclei} çekirdek.`] };
  },
});
