import { seedSections } from "../seedAndFruitStructure";
import { C, L, S, T, lead, mk } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

const wholeSeed = [[149, 36], [221, 61], [259, 135], [250, 239], [200, 303], [139, 330], [70, 270], [45, 162], [76, 77]] as [number, number][];

export const seedStructureComparisonFigure = mk({
  caption: "Mısır ve fasulye kesiti modeli çenekleri, embriyo eksenini ve başlıca depo dokusunu karşılaştırır.",
  alt: "Mısır tanesinde geniş endosperm ve küçük embriyo ile bir çenek. Fasulye tohumunda iki büyük depo çeneği, aralarında embriyonik kök ve sürgün. Dış sınırlar koruyucu örtüyü gösterir.",
  h: 352,
  steps: seedSections.map(entry => entry.title),
  draw: (_value, step) => {
    const corn = step === 0;
    const els: El[] = [S(wholeSeed, { tone: "warn", bold: true })];
    if (corn) {
      els.push(S([[145, 58], [216, 86], [236, 153], [222, 239], [180, 299], [140, 302], [79, 247], [64, 162], [92, 96]], { tone: "c", fill: "c" }));
      els.push(S([[98, 170], [151, 185], [165, 231], [135, 289], [101, 277], [80, 218]], { tone: "a", fill: "a", bold: true }));
      els.push(L(113, 215, 112, 264, { tone: "warn", bold: true }), C(113, 215, 8, { tone: "warn", fill: "warn" }), C(112, 264, 6, { tone: "warn", fill: "warn" }));
      els.push(...lead(217, 142, 295, 132, "Endosperm", "c", true));
      els.push(...lead(151, 191, 295, 177, "Bir çenek", "a", true));
      els.push(...lead(113, 215, 295, 218, "Embriyonik sürgün", "warn"));
      els.push(...lead(112, 264, 295, 269, "Embriyonik kök", "warn"));
      els.push(...lead(226, 80, 295, 65, "Dış örtü", "warn"));
    } else {
      els.push(S([[130, 62], [157, 109], [122, 164], [126, 223], [146, 291], [97, 286], [65, 231], [64, 134], [93, 79]], { tone: "a", fill: "a", bold: true }));
      els.push(S([[179, 66], [223, 104], [238, 173], [229, 238], [188, 286], [159, 292], [147, 236], [152, 178], [175, 123]], { tone: "a", fill: "a", bold: true }));
      els.push(L(143, 163, 139, 252, { tone: "warn", bold: true }), C(143, 163, 8, { tone: "warn", fill: "warn" }), C(139, 252, 6, { tone: "warn", fill: "warn" }));
      els.push(...lead(218, 88, 295, 64, "Tohum kabuğu", "warn"));
      els.push(...lead(209, 132, 295, 127, "Depo çenekleri", "a", true));
      els.push(...lead(143, 163, 295, 167, "Embriyonik sürgün", "warn"));
      els.push(...lead(141, 207, 295, 212, "Hipokotil", "warn"));
      els.push(...lead(139, 252, 295, 265, "Embriyonik kök", "warn"));
    }
    els.push(T(282, 329, `Çenek sayısı ${seedSections[step].cotyledons}`, "e", { tone: "a", bold: true }));
    return { els, readout: [seedSections[step].detail] };
  },
});
