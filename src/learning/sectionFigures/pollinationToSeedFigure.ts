import { fertilizationProducts, pollinationToSeedStages } from "../pollinationToSeed";
import { A, B, C, L, PL, S, T, lead, mk } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

const styleX = 184;
const pipedPath: [number, number][] = [[184, 68], [184, 115], [184, 194], [176, 230], [141, 291], [158, 320], [185, 316]];

function pistil(stage: number) {
  const els: El[] = [
    S([[146, 71], [162, 55], [205, 55], [222, 71], [209, 83], [159, 83]], { tone: "a", fill: "a", bold: true }),
    L(161, 83, 161, 199, { tone: "a", bold: true }), L(208, 83, 208, 199, { tone: "a", bold: true }),
    S([[161, 194], [109, 223], [86, 301], [130, 351], [221, 351], [270, 305], [250, 227], [208, 194]], { tone: "a", fill: "muted", bold: true }),
    S([[173, 313], [162, 284], [176, 248], [207, 247], [232, 270], [221, 309], [201, 316]], { tone: "b", open: true, bold: true }),
    ...lead(214, 72, 295, 51, "Tepecik", "a", true),
    ...lead(208, 148, 295, 141, "Dişicik borusu", "a"),
    ...lead(250, 237, 295, 222, "Yumurtalık", "a"),
    ...lead(221, 278, 295, 272, "Tohum taslağı", "b"),
    ...lead(185, 316, 295, 334, "Mikropil", "b", true),
  ];
  if (stage === 0) {
    els.push(C(110, 42, 10, { tone: "warn" }), A(122, 47, 168, 59, "warn", { bold: true }), C(184, 63, 10, { tone: "warn", fill: "warn" }));
    els.push(T(64, 28, "Polen", "e", { tone: "warn", bold: true }));
  } else {
    els.push(C(styleX, 64, 10, { tone: "warn", fill: "warn" }));
    els.push(PL(pipedPath.slice(0, stage === 1 ? 3 : pipedPath.length), { tone: "warn", bold: true, open: true }));
    els.push(T(148, 140, "Polen tüpü", "w", { tone: "warn", bold: true }));
    if (stage === 2) {
      els.push(C(178, 319, 5, { tone: "warn", fill: "warn" }), C(169, 320, 5, { tone: "warn", fill: "warn" }));
    }
  }
  return els;
}

export const pollinationToSeedFigure = mk({
  caption: "Tozlaşma, polen tüpü ve çift döllenme şeması. Şekil tohum taslağındaki açıklığı ve iki ayrı birleşmenin sonuçlarını gösterir.",
  alt: "Polen tepeciğe taşınıyor. Polen tüpü dişicik borusundan geçip tohum taslağının mikropil açıklığına ulaşıyor. İki ayrı sperm yumurta ve merkez hücreye gidiyor. Tohum kesitinde embriyo, besi dokusu ve kabuk çiziliyor.",
  h: 378,
  steps: pollinationToSeedStages.map(entry => entry.title),
  draw: (_value, step) => {
    let els: El[];
    if (step <= 2) {
      els = pistil(step);
    } else if (step === 3) {
      els = [
        S([[150, 50], [214, 98], [232, 201], [210, 286], [166, 328], [139, 328], [87, 303], [65, 215], [68, 120], [93, 76]], { tone: "b", open: true, bold: true }),
        T(157, 26, "Embriyo kesesi", "c", { tone: "b", bold: true }),
        T(54, 359, "Sperm (n)", "e", { tone: "warn", bold: true }),
        C(32, 358, 7, { tone: "warn", fill: "warn" }),
      ];
      fertilizationProducts.forEach((product, index) => {
        const egg = index === 0;
        const y = egg ? 242 : 115;
        els.push(C(42, y, 10, { tone: "warn", fill: "warn" }), A(54, y, 99, y, "warn", { bold: true }));
        els.push(C(144, y, 34, { tone: "a", fill: "a" }), C(egg ? 144 : 130, y, 7, { tone: "ink", fill: "ink" }));
        if (!egg) els.push(C(156, y, 7, { tone: "ink", fill: "ink" }));
        els.push(T(145, y + 59, product.target, "c", { tone: "a" }));
        els.push(A(238, y, 285, y, "a", { bold: true }));
        els.push(...B(408, y, `${product.name}\n${product.maternal + product.paternal}n`, { tone: "a", fill: "a", w: 221, h: 84, bold: true }));
      });
    } else {
      els = [
        S([[142, 51], [220, 65], [251, 167], [225, 280], [157, 334], [86, 306], [59, 216], [78, 108]], { tone: "warn", fill: "warn", bold: true }),
        S([[145, 73], [197, 90], [228, 174], [201, 263], [156, 305], [108, 279], [84, 209], [97, 127]], { tone: "a", fill: "a", bold: true }),
        S([[118, 216], [144, 176], [171, 181], [188, 226], [160, 259], [125, 248]], { tone: "b", fill: "b", bold: true }),
        ...lead(217, 80, 294, 67, "Tohum kabuğu", "warn", true),
        ...lead(209, 156, 294, 153, "Endosperm", "a", true),
        ...lead(169, 219, 294, 234, "Embriyo", "b", true),
      ];
    }
    return { els, readout: [pollinationToSeedStages[step].detail] };
  },
});
