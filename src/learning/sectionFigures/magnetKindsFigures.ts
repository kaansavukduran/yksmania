import { coilPoleReading, magnetKindsExampleTitle, magnetKindsTitle } from "../magnetKinds";
import { circle, poly, seg, txt, v, vec, type El, type FigureDef } from "./figureKit";

const permanent: El[] = [
  poly([v(-3.45, .26), v(-1.93, .26), v(-1.93, 1.08), v(-3.45, 1.08)], { tone: "b", fill: "b" }),
  poly([v(-1.93, .26), v(-.40, .26), v(-.40, 1.08), v(-1.93, 1.08)], { tone: "warn", fill: "warn" }),
  txt(v(-2.69, .67), "S", "c", { bold: true }),
  txt(v(-1.16, .67), "N", "c", { bold: true }),
  txt(v(-1.93, -.85), "Çubuk", "c", { bold: true }),
  poly([v(.62, 1.54), v(.62, -.2), v(1.36, -.2)], { open: true, tone: "warn", bold: true }),
  poly([v(1.36, -.2), v(2.10, -.2), v(2.10, 1.54)], { open: true, tone: "b", bold: true }),
  txt(v(.62, 1.96), "N", "c", { bold: true }),
  txt(v(2.10, 1.96), "S", "c", { bold: true }),
  txt(v(1.36, -.85), "U mıknatıs", "c", { bold: true }),
  circle(v(3.28, .67), .64, { tone: "c", fill: "c" }),
  txt(v(3.28, -.85), "Disk", "c", { bold: true }),
];

function electromagnet(current: number) {
  const poles = coilPoleReading(current);
  const els: El[] = [
    poly([v(-2.5, -.31), v(2.5, -.31), v(2.5, .31), v(-2.5, .31)], { tone: "muted", fill: "muted" }),
    txt(v(0, 1.7), "Bobin ve demir çekirdek", "c", { bold: true }),
    ...[-1.5, -.9, -.3, .3, .9, 1.5].map(x => seg(v(x - .18, -.58), v(x + .18, .58), { tone: "a", bold: true })),
    txt(v(-3.36, 0), poles.left ?? "–", "c", { bold: true }),
    txt(v(3.36, 0), poles.right ?? "–", "c", { bold: true }),
    txt(v(0, -1.54), current === 0 ? "Akım kesik" : current > 0 ? "Akım 1. yönde" : "Akım ters yönde", "c", { bold: true }),
  ];
  if (current !== 0) els.push(vec(v(-1.15 * current, -.92), v(1.15 * current, -.92), { tone: "warn", bold: true }));
  return els;
}

const states = [1, -1, 0];
const choices = ["Kalıcı mıknatıslar", "Bobin akımı var", "Bobin akımı ters", "Bobin akımı kesik"];

const readout = (current: number) => {
  const poles = coilPoleReading(current);
  return poles.left === null
    ? "Akım kesik. İdeal bobinin akımdan doğan alanı sıfır."
    : `Bobinin sol ucu ${poles.left}, sağ ucu ${poles.right}.`;
};

export const magnetKindsFigures = {
  [magnetKindsTitle]: {
    caption: "Kalıcı mıknatıs örneklerini, akımı açılan veya ters çevrilen bobinle karşılaştır.",
    alt: "Çubuk, U ve disk biçimli kalıcı mıknatıslar ile sabit sarımlı demir çekirdekli bobin. Bobin adımlarında kutuplar akımla değişir.",
    steps: choices,
    draw: (_value, step) => step === 0
      ? { els: permanent, readout: ["Çubuk, U ve disk kalıcı mıknatıs biçimleridir. Alan oluşturmak için bobin akımı gerekmez."] }
      : { els: electromagnet(states[step - 1]), readout: [readout(states[step - 1])] },
  },
  [magnetKindsExampleTitle]: {
    caption: "Aynı bobinde akımı kes. Akımdan doğan kutuplar ortadan kalkar.",
    alt: "Aynı demir çekirdekli bobinde önce akım ve iki uç, sonra akım kesilince kutup işaretlerinin kalkması.",
    steps: ["Bobin akımı var", "Bobin akımı kesik"],
    draw: (_value, step) => {
      const current = step === 0 ? 1 : 0;
      return { els: electromagnet(current), readout: [readout(current)] };
    },
  },
} satisfies Record<string, FigureDef>;
