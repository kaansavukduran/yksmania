import { transpirationPathSteps } from "../xylemTranspirationEvidence";
import { A, C, L, PL, R, S, T, mk } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

const plantLocations = [[133, 112], [117, 236], [113, 370]] as const;
const detailY = 140;

function tree(step: number): El[] {
  const [x, y] = plantLocations[step];
  return [
    R(24, 335, 198, 416, { tone: "muted", fill: "muted" }),
    S([[75, 159], [48, 141], [52, 105], [76, 82], [110, 56], [142, 72], [156, 92], [177, 111], [174, 139], [151, 158]], { tone: "a", fill: "a" }),
    S([[104, 335], [103, 199], [86, 157], [91, 150], [112, 188], [117, 156], [131, 131], [139, 133], [127, 161], [127, 335]], { tone: "ink", fill: "muted" }),
    PL([[115, 332], [113, 371], [83, 398]], { tone: "ink", open: true, bold: true }),
    PL([[115, 347], [94, 365], [59, 382]], { tone: "ink", open: true }),
    PL([[113, 370], [145, 384], [175, 395]], { tone: "ink", open: true }),
    L(38, 335, 190, 335, { tone: "muted" }),
    A(44, 371, 44, 181, "c", { bold: true }),
    T(44, 161, "Su", "c", { tone: "c", bold: true }),
    L(x + 9, y, 181, y, { tone: "a", bold: true }),
    L(181, y, 208, detailY, { tone: "a", bold: true }),
    C(x, y, 9, { tone: "a", bold: true }),
  ];
}

function leafDetail(): El[] {
  const cells = [250, 299, 348, 397, 446].map(x =>
    S([[x - 18, 171], [x - 23, 147], [x, 124], [x + 22, 145], [x + 18, 169]], { tone: "a", fill: "a" }),
  );
  return [
    T(350, 100, "Mezofil ve su filmi", "c", { bold: true }),
    ...cells,
    S([[229, 176], [278, 179], [327, 176], [376, 179], [425, 176], [467, 179]], { tone: "b", open: true, bold: true }),
    L(229, 248, 325, 248, { tone: "ink", bold: true }),
    L(377, 248, 476, 248, { tone: "ink", bold: true }),
    S([[324, 245], [306, 259], [329, 267], [342, 254]], { tone: "a", fill: "a" }),
    S([[378, 245], [396, 259], [373, 267], [360, 254]], { tone: "a", fill: "a" }),
    A(351, 185, 351, 298, "b", { dash: true, bold: true }),
    T(235, 216, "İç hava", "e", { tone: "muted" }),
    T(390, 286, "Stoma", "e", { bold: true }),
    L(371, 262, 386, 281, { tone: "muted", thin: true }),
    T(351, 325, "Su buharı dışarı", "c", { tone: "b", bold: true }),
  ];
}

function vesselDetail(): El[] {
  const wall = 324;
  const columnX = 395;
  const molecules = [139, 177, 215, 253, 291, 329];
  return [
    T(383, 97, "Ksilem boşluğu", "c", { bold: true }),
    R(wall - 11, 124, wall + 1, 344, { tone: "muted", fill: "muted", bold: true }),
    R(447, 124, 459, 344, { tone: "muted", fill: "muted", bold: true }),
    ...molecules.slice(0, -1).map((y, index) => L(columnX, y, columnX, molecules[index + 1], { tone: "c", dash: true, bold: true })),
    ...molecules.map(y => C(columnX, y, 9, { tone: "b", fill: "b", bold: true })),
    C(wall + 19, 253, 9, { tone: "b", fill: "b", bold: true }),
    L(wall + 3, 253, wall + 10, 253, { tone: "warn", dash: true, bold: true }),
    L(300, 165, columnX - 10, 156, { tone: "c", thin: true }),
    L(300, 253, wall + 8, 253, { tone: "warn", thin: true }),
    T(215, 146, "Kohezyon", "e", { tone: "c", bold: true }),
    T(215, 234, "Adhezyon", "e", { tone: "warn", bold: true }),
    T(397, 372, "Ksilem çeperleri", "c"),
  ];
}

function rootDetail(): El[] {
  return [
    T(234, 101, "Toprak", "e", { bold: true }),
    T(372, 101, "Epidermis", "e", { bold: true }),
    C(262, 150, 8, { tone: "b", fill: "b" }),
    C(272, 198, 9, { tone: "b", fill: "b" }),
    C(247, 241, 7, { tone: "b", fill: "b" }),
    S([[480, 140], [414, 143], [388, 179], [361, 187], [323, 173], [302, 177], [305, 189], [353, 211], [384, 222], [425, 245], [478, 247]], { tone: "a", fill: "a", bold: true }),
    L(480, 140, 478, 247, { tone: "a", bold: true }),
    A(270, 152, 326, 186, "b", { bold: true }),
    A(331, 187, 460, 197, "b", { bold: true }),
    T(347, 258, "Emici tüy", "c", { bold: true }),
    L(342, 228, 323, 196, { tone: "muted" }),
    T(320, 308, "Su köke girer", "c", { tone: "b", bold: true }),
  ];
}

const details = [leafDetail, vesselDetail, rootDetail];
export const xylemTranspirationFigure = mk({
  caption: "Ağaçta suyun yönünü gösteren şema. Yaprakta buhar çıkışını, ksilemde kesintisiz sıvı sütununu ve kökte su girişini ayrı adımlarda izle.",
  alt: "Sol tarafta kökleri, gövdesi ve yaprakları olan ağaç, yanında yukarı bakan su oku. Sağdaki ayrıntı sırasıyla yaprağın stomadan buhar çıkışını, ksilemde iki çeper arasındaki su sütununu ve toprak suyunun emici tüye girişini gösteriyor.",
  h: 448,
  steps: transpirationPathSteps.map(({ title }) => title),
  draw: (_value, step) => ({ els: [...tree(step), ...details[step]()], readout: [transpirationPathSteps[step].detail] }),
});
