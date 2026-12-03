import { radialTransportSteps } from "../radialRootTransport";
import type { El } from "./figureKit";
import { A, C, L, R, S, T, mk } from "./biologyFigures060Kit";

const wallLeft = 142;
const wallRight = 278;
const symplastX = 231;
const apoplastX = 149;
const tissueRows = [
  { top: 88, bottom: 145, label: "Epidermis", labelY: 112 },
  { top: 145, bottom: 200 },
  { top: 200, bottom: 255, label: "Korteks", labelY: 213 },
  { top: 255, bottom: 310, label: "Endodermis", labelY: 249 },
  { top: 310, bottom: 366, label: "Merkezî silindir", labelY: 333 },
];

const membraneInset = 13;
const bandY = 281;
const steleExit = 366;
const xylemTop = 386;

export const radialRootTransportFigure = mk({
  caption: "Topraktan ksileme doğru bir kök dilimi. Kesikli yol çeperi, düz yol sitoplazmayı kullanır. Şema doku sırasını gösterir.",
  alt: "Toprak ve emici tüy üstte. Aşağı doğru epidermis, iki korteks hücresi, endodermis, merkezî silindir ve ksilem sıralanır. Kaspari şeridi endodermis çeperinde işaretlidir. Adım değiştikçe düz simplast ve kesikli apoplast yolları ayrı ayrı gösterilir.",
  h: 475,
  steps: radialTransportSteps.map(({ title }) => title),
  draw: (_value, step) => {
    const showsSymplast = step === 1 || step === 3;
    const showsApoplast = step === 2 || step === 3;
    const els: El[] = [
      T(26, 16, "Toprak", "e", { bold: true }),
      S([[wallLeft, 89], [111, 85], [72, 68], [42, 46], [44, 39], [83, 55], [114, 63], [wallLeft, 68], [wallRight, 68], [wallRight, 89]], { tone: "ink", open: true }),
      S([[wallLeft, 101], [110, 96], [67, 72], [78, 64], [108, 73], [wallLeft, 80], [wallRight - membraneInset, 80], [wallRight - membraneInset, 102]], { tone: "b", open: true, thin: true }),
      L(292, 43, 100, 64, { tone: "muted" }),
      T(299, 43, "Emici tüy", "e"),
      R(wallLeft, 88, wallRight, steleExit, { tone: "ink", fill: "muted" }),
    ];
    for (const row of tissueRows) {
      els.push(L(wallLeft, row.bottom, wallRight, row.bottom, { tone: "ink" }));
      els.push(R(wallLeft + membraneInset, row.top + 8, wallRight - membraneInset, row.bottom - 8, { tone: "b", fill: "b" }));
      if (row.label && row.labelY !== undefined) {
        els.push(L(wallRight, row.labelY, 291, row.labelY, { tone: "muted" }), T(299, row.labelY, row.label, "e", { bold: row.top === 255 }));
      }
    }
    els.push(L(91, 156, wallLeft, 162, { tone: "muted", thin: true }), T(24, 156, "Çeper", "e"));
    els.push(L(122, 206, wallLeft + membraneInset, 219, { tone: "muted", thin: true }), T(24, 206, "Hücre zarı", "e", { tone: "b" }));
    els.push(R(wallLeft, bandY - 4, wallLeft + membraneInset, bandY + 4, { tone: "warn", fill: "warn", bold: true }));
    els.push(R(wallRight - membraneInset, bandY - 4, wallRight, bandY + 4, { tone: "warn", fill: "warn", bold: true }));
    els.push(L(wallRight, bandY, 291, bandY, { tone: "warn" }), T(299, bandY, "Kaspari şeridi", "e", { tone: "warn", bold: true }));
    els.push(R(wallLeft, xylemTop, wallRight, xylemTop + 51, { tone: "a", fill: "a", bold: true }));
    els.push(L(wallRight, xylemTop + 26, 291, xylemTop + 26, { tone: "muted" }), T(299, xylemTop + 26, "Ksilem boşluğu", "e"));

    if (showsSymplast) {
      els.push(A(27, 47, 66, 59, "c", { bold: true }));
      els.push(L(66, 59, 129, 77, { tone: "c", bold: true }));
      els.push(L(129, 77, symplastX, 77, { tone: "c", bold: true }));
      els.push(A(symplastX, 77, symplastX, step === 3 ? xylemTop + 38 : steleExit - 15, "c", { bold: true }));
      for (const row of tissueRows.slice(0, -1)) {
        els.push(C(symplastX, row.bottom, 4, { tone: "c", fill: "c" }));
      }
      els.push(L(symplastX + 8, 145, 291, 168, { tone: "muted", thin: true }), T(299, 168, "Plazmodezm", "e", { tone: "c", bold: true }));
    }
    if (showsApoplast) {
      els.push(L(58, 80, apoplastX, 90, { tone: "warn", dash: true, bold: true }));
      els.push(L(apoplastX, 90, apoplastX, 268, { tone: "warn", dash: true, bold: true }));
      els.push(A(apoplastX, 268, 184, 268, "warn", { bold: true }));
      els.push(A(184, 268, 184, step === 3 ? xylemTop + 38 : steleExit - 15, "warn", { bold: true }));
      els.push(C(184, 310, 4, { tone: "warn", fill: "warn" }));
      if (step === 2) {
        els.push(L(101, 254, 157, 265, { tone: "muted", thin: true }), T(24, 244, "Zar geçişi", "e", { tone: "warn", bold: true }));
      }
    }
    if (showsSymplast) els.push(L(22, 459, 49, 459, { tone: "c", bold: true }), T(58, 459, "Simplast", "e", { tone: "c" }));
    if (showsApoplast) els.push(L(233, 459, 260, 459, { tone: "warn", dash: true, bold: true }), T(269, 459, "Apoplast ile başlar", "e", { tone: "warn" }));
    const current = radialTransportSteps[step];
    return { els, readout: [current.explanation, current.detail] };
  },
});
