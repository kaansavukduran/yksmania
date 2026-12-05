import { dryCellTitle, rechargeableCellDirection, rechargeableCellTitle, rechargeableExampleTitle } from "../cellChargeDirection";
import { circle, poly, seg, txt, v, vec, type FigureDef } from "./figureKit";

const dryCell: FigureDef = {
  caption: "Kesitte çinko gövde, elektrolit ve artı uçtaki grafit çubuk ayrı gösterilir.",
  alt: "Kuru pilin kesiti ve lambalı dış devresi. Çinko gövde eksi, grafit çubuk artı uca bağlı. Dış telde elektron oku eksi uçtan artı uca yönelir.",
  draw: () => ({
    els: [
      poly([v(-1.4, 2.45), v(-1.4, -.63), v(1.4, -.63), v(1.4, 2.45)], { open: true, bold: true, tone: "ink" }),
      poly([v(-1.18, 2.18), v(-1.18, -.4), v(1.18, -.4), v(1.18, 2.18)], { fill: "b", tone: "b" }),
      seg(v(0, -.14), v(0, 2.72), { tone: "ink", bold: true }),
      seg(v(-.3, 2.72), v(.3, 2.72), { tone: "ink", bold: true }),
      poly([v(0, -.63), v(0, -1.21), v(-2.47, -1.21), v(-2.47, 3.2), v(-1.55, 3.2)], { open: true }),
      poly([v(-.85, 3.2), v(0, 3.2), v(0, 2.72)], { open: true }),
      circle(v(-1.20, 3.2), .35, { fill: "warn", tone: "ink" }),
      seg(v(-1.43, 2.97), v(-.97, 3.43)),
      seg(v(-1.43, 3.43), v(-.97, 2.97)),
      vec(v(-2.47, .1), v(-2.47, 1.59), { tone: "a", bold: true }),
      txt(v(-2.95, 1.03), "e⁻", "c", { small: true, bold: true }),
      seg(v(.1, 2.34), v(1.82, 2.72), { tone: "muted" }),
      txt(v(1.99, 2.79), "Grafit · +", "e", { small: true, bold: true }),
      seg(v(.72, 1.13), v(1.82, 1.13), { tone: "muted" }),
      txt(v(1.99, 1.13), "Elektrolit", "e", { small: true }),
      seg(v(1.42, .07), v(1.82, -.23), { tone: "muted" }),
      txt(v(1.99, -.36), "Çinko · −", "e", { small: true, bold: true }),
    ],
    readout: ["Deşarjda çinko gövde (−) anottur. Grafit çubuk artı uca bağlıdır.", "Dış telde elektron hareketi − uçtan + uca."],
  }),
};

function batteryFlow(charging: boolean) {
  const direction = rechargeableCellDirection(charging);
  const contour = [v(-2.4, 0), v(-2.4, 2.55), v(-.62, 2.55)];
  const leftStart = charging ? v(-2.4, 1.9) : v(-2.4, .78);
  const leftEnd = charging ? v(-2.4, .78) : v(-2.4, 1.9);
  const rightStart = v(2.4, leftEnd[1]);
  const rightEnd = v(2.4, leftStart[1]);
  return {
    els: [
      poly([v(-2.94, 0), v(-2.94, -.96), v(2.94, -.96), v(2.94, 0)], { fill: "b", tone: "ink" }),
      poly(contour, { open: true }),
      poly([v(.62, 2.55), v(2.4, 2.55), v(2.4, 0)], { open: true }),
      vec(leftStart, leftEnd, { tone: "a", bold: true }),
      vec(rightStart, rightEnd, { tone: "a", bold: true }),
      txt(v(-2.4, -.36), "+", "c", { bold: true }),
      txt(v(2.4, -.36), "−", "c", { bold: true }),
      txt(v(0, -.46), "Şarj edilebilir akü", "c", { small: true, bold: true }),
      ...(charging ? [
        poly([v(-.62, 2.16), v(.62, 2.16), v(.62, 2.94), v(-.62, 2.94)], { fill: "muted" as const }),
        txt(v(0, 3.42), "Şarj cihazı", "c", { small: true, bold: true }),
      ] : [
        seg(v(-.62, 2.55), v(-.37, 2.55)),
        seg(v(.37, 2.55), v(.62, 2.55)),
        circle(v(0, 2.55), .37, { fill: "warn" as const }),
        seg(v(-.25, 2.3), v(.25, 2.8)),
        seg(v(-.25, 2.8), v(.25, 2.3)),
        txt(v(0, 3.42), "Lamba", "c", { small: true, bold: true }),
      ]),
      txt(v(0, 1.13), "Dış akım", "c", { small: true }),
    ],
    readout: [direction.conventional, direction.energy],
  };
}

export const cellChargeDirectionFigures = {
  [dryCellTitle]: dryCell,
  [rechargeableCellTitle]: {
    caption: "Deşarjdan şarja geç. Aynı artı uçta akım okunun yönünü karşılaştır.",
    alt: "Şarj edilebilir akünün solda artı, sağda eksi ucu var. Deşarjda lamba bağlı, şarjda şarj cihazı bağlı. Dış akım okları iki durumda ters yönlü.",
    steps: ["Deşarj", "Şarj"],
    draw: (_value, step) => batteryFlow(step === 1),
  },
  [rechargeableExampleTitle]: {
    caption: "Dış akım artı uca giriyor. Akü enerji alıyor.",
    alt: "Şarj cihazı bağlı. Soldaki akım oku akünün artı ucuna yönelmiş.",
    draw: () => batteryFlow(true),
  },
} satisfies Record<string, FigureDef>;
