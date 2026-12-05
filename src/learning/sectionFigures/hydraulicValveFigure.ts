import { hydraulicPistonStart, hydraulicRightLoad, hydraulicValveAreas, hydraulicValveState } from "../mebiHydraulicValve";
import { fmt, poly, seg, txt, v, vec, type FigureDef } from "./figureKit";

const outerLeft = 0;
const innerLeft = 1.06;
const innerRight = 3.35;
const outerRight = innerRight + innerLeft * Math.sqrt(hydraulicValveAreas.right / hydraulicValveAreas.left);
const valveX = (innerLeft + innerRight) / 2;
const leftCenter = (outerLeft + innerLeft) / 2;
const rightCenter = (innerRight + outerRight) / 2;
const scale = 2.65;
const pipeHeight = .52;
const chamberBottom = .12;
const y = (depth: number) => chamberBottom + depth * scale;
const equilibriumText = "Aynı seviyedeki ölçümler eşit. Akış durdu.";

export const hydraulicValveFigure = {
  caption: "Sol kuvveti değiştir. Musluğu kapalıyken ve yeni açıldığında incele, ardından son statik dengeye geç.",
  alt: "Dar sol piston ile geniş sağ pistonun altında su var. M musluğu dip borusunda. Ortadaki ok ilk akış yönünü gösterir. Son adım, sol ve sağ piston yüksekliğini ve iki taban basıncını verir.",
  param: { label: "Küçük pistona uygulanan kuvvet", unit: " N", min: 100, max: 200, step: 25, init: 150 },
  steps: ["Musluk kapalı", "Musluk yeni açıldı", "Son denge"],
  draw: (force, step) => {
    const atEquilibrium = step === 2;
    const { leftDepth, rightDepth, leftPressure, rightPressure, incomingFlow } = hydraulicValveState(force, atEquilibrium);
    const leftY = y(leftDepth);
    const rightY = y(rightDepth);
    const wallsTop = y(1.3) + .22;
    const flow = step === 1 && incomingFlow !== "yok";
    const flowTip = incomingFlow === "sağa" ? valveX + .56 : valveX - .56;
    return {
      els: [
        poly([v(outerLeft, chamberBottom), v(outerRight, chamberBottom), v(outerRight, rightY), v(innerRight, rightY),
          v(innerRight, pipeHeight), v(innerLeft, pipeHeight), v(innerLeft, leftY), v(outerLeft, leftY)], { tone: "b", fill: "b" }),
        poly([v(outerLeft, wallsTop), v(outerLeft, chamberBottom), v(outerRight, chamberBottom), v(outerRight, wallsTop)], { open: true, tone: "ink" }),
        poly([v(innerLeft, wallsTop), v(innerLeft, pipeHeight), v(innerRight, pipeHeight), v(innerRight, wallsTop)], { open: true, tone: "ink" }),
        seg(v(outerLeft, leftY), v(innerLeft, leftY), { tone: "c", bold: true }),
        seg(v(innerRight, rightY), v(outerRight, rightY), { tone: "c", bold: true }),
        seg(v(innerLeft + .17, y(hydraulicPistonStart)), v(innerRight - .17, y(hydraulicPistonStart)), { tone: "muted", dash: true }),
        vec(v(leftCenter, leftY + .66), v(leftCenter, leftY + .09), { tone: "a", bold: true }),
        vec(v(rightCenter, rightY + .66), v(rightCenter, rightY + .09), { tone: "a", bold: true }),
        txt(v(leftCenter, leftY + .88), `${fmt(force)} N`, "c", { small: true }),
        txt(v(rightCenter, rightY + .88), `${fmt(hydraulicRightLoad)} N`, "c", { small: true }),
        ...(step === 0 ? [seg(v(valveX, chamberBottom), v(valveX, pipeHeight), { tone: "warn", bold: true })] : []),
        ...(flow ? [vec(v(2 * valveX - flowTip, .33), v(flowTip, .33), { tone: "a", bold: true })] : []),
        txt(v(valveX, .87), step === 0 ? "M kapalı" : "M açık", "c", { small: true, bold: true }),
        txt(v(leftCenter, -.35), `Sol ${fmt(leftPressure, 2)} kPa`, "c", { small: true }),
        txt(v(rightCenter, -.35), `Sağ ${fmt(rightPressure, 2)} kPa`, "c", { small: true }),
      ],
      readout: [
        `Sol taban ${fmt(leftPressure, 2)} kPa. Sağ taban ${fmt(rightPressure, 2)} kPa.`,
        `Sol piston ${fmt(leftDepth, 2)} m. Sağ piston ${fmt(rightDepth, 2)} m.`,
        atEquilibrium ? equilibriumText
          : step === 0 ? "M kapalı. Kollar arasında su geçişi yok."
          : flow ? `İlk anda su ${incomingFlow} akar.` : "Başlangıç basınçları eşit. Musluk açılınca akış başlamaz.",
      ],
    };
  },
} satisfies FigureDef;
