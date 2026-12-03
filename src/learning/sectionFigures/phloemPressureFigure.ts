import { phloemPressureStages } from "../phloemPressureStages";
import { A, B, C, L, R, T, mk } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

const xylem = { left: 45, right: 119, center: 82 };
const phloem = { left: 235, right: 292, center: 264 };
const upper = 112;
const lower = 320;
const companionX = 366;
const outsideX = 481;

export const phloemPressureFigure = mk({
  caption: "Basınç akışı modeli. Yukarı doğru su taşıyan ksilem ile kaynak ve havuz arasındaki floem borusu ayrı. Her adım ilgili okları gösterir.",
  alt: "Solda ksilem, ortada kalburlu floem borusu. Sağ üstte kaynak ve arkadaş hücresi, sağ altta havuz ve arkadaş hücresi. Şeker kaynak ucunda floeme girip havuz ucunda ayrılır. Su kaynak tarafında ksilemden floeme ve havuz tarafında floemden ksileme geçer.",
  h: 425,
  steps: phloemPressureStages.map(({ title }) => title),
  draw: (_value, step) => {
    const els: El[] = [
      R(xylem.left, 57, xylem.right, 384, { tone: "c", fill: "c" }),
      R(phloem.left, 57, phloem.right, 384, { tone: "b", fill: "b" }),
      A(xylem.center, 360, xylem.center, 80, "c", { bold: true }),
      T(xylem.center, 25, "Ksilem", "c", { tone: "c", bold: true }),
      T(phloem.center, 25, "Floem", "c", { tone: "b", bold: true }),
      ...B(companionX, upper, "Arkadaş\nhücresi", { w: 93, h: 75, tone: "a", fill: "a" }),
      ...B(companionX, lower, "Arkadaş\nhücresi", { w: 93, h: 75, tone: "a", fill: "a" }),
      ...B(outsideX, upper, "Kaynak", { w: 85, h: 68, tone: "a", fill: "a", bold: true }),
      ...B(outsideX, lower, "Havuz", { w: 85, h: 68, tone: "warn", fill: "warn", bold: true }),
    ];
    for (const y of [156, 204, 252]) {
      els.push(L(phloem.left, y, phloem.right, y, { tone: "muted" }));
      for (const offset of [-24, 0, 24]) els.push(C(phloem.center + offset, y, 3, { tone: "b", fill: "b" }));
    }
    if (step === 0) {
      els.push(A(437, upper, 416, upper, "a", { bold: true }), A(318, upper, 295, upper, "a", { bold: true }));
      els.push(T(companionX, upper + 75, "Şeker yüklenir", "c", { tone: "a", bold: true }));
    }
    if (step === 1) {
      els.push(A(xylem.right, upper, phloem.left, upper, "c", { bold: true }));
      els.push(T(177, upper + 24, "Su girer", "c", { tone: "c", bold: true }));
    }
    if (step === 2) {
      els.push(
        A(phloem.center, 89, phloem.center, 355, "b", { bold: true }),
        L(phloem.right, 82, 329, 52, { tone: "b", thin: true }),
        T(336, 51, "Yüksek basınç", "e", { tone: "b", bold: true }),
        L(phloem.right, 355, 329, 390, { tone: "b", thin: true }),
        T(336, 391, "Düşük basınç", "e", { tone: "b", bold: true }),
      );
    }
    if (step === 3) {
      els.push(A(295, lower, 318, lower, "warn", { bold: true }), A(416, lower, 437, lower, "warn", { bold: true }));
      els.push(T(companionX, lower + 80, "Şeker boşaltılır", "c", { tone: "warn", bold: true }));
    }
    if (step === 4) {
      els.push(A(phloem.left, lower, xylem.right, lower, "c", { bold: true }));
      els.push(T(177, lower + 25, "Su döner", "c", { tone: "c", bold: true }));
    }
    return { els, readout: [phloemPressureStages[step].detail] };
  },
});
