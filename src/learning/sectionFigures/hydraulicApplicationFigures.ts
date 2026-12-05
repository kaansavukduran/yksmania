import { brakeMasterAreaCm2, brakePadAreaCm2, brakePressureTransfer, hydraulicBrakeTitle, hydraulicSyringeTitle, syringeAreaCm2, syringeDisplacement, syringeInitialMl } from "../mebiHydraulicApplications";
import { fmt, poly, seg, txt, v, vec, type FigureDef, type Tone } from "./figureKit";

const rectangle = (left: number, bottom: number, right: number, top: number, fill: Tone) =>
  poly([v(left, bottom), v(right, bottom), v(right, top), v(left, top)], { fill, tone: "ink" });

export const hydraulicApplicationFigures = {
  [hydraulicSyringeTitle]: {
    caption: "Pistonu ilerlet. Uçtan çıkan sıvı ile haznede kalan sıvının toplamını kontrol et.",
    alt: "Solda piston, yatay haznede sıvı, sağda açık uç. Sürgü arttıkça piston sağa ilerler, haznedeki sıvı azalır ve çıkan hacim artar.",
    param: { label: "Pistonun ilerlemesi", unit: " cm", min: 0, max: 3, step: .5, init: 2 },
    draw: (distance) => {
      const { outgoingMl, remainingMl } = syringeDisplacement(distance);
      const barrelStart = 1.1;
      const barrelEnd = 4.35;
      const piston = barrelEnd - (barrelEnd - barrelStart) * remainingMl / syringeInitialMl;
      const rodStart = piston - 1.05;
      return {
        els: [
          poly([v(piston, .74), v(barrelEnd, .74), v(barrelEnd, 1.08), v(5.06, 1.08),
            v(5.06, 1.54), v(barrelEnd, 1.54), v(barrelEnd, 1.88), v(piston, 1.88)], { fill: "b", tone: "b" }),
          poly([v(barrelStart, .74), v(barrelEnd, .74), v(barrelEnd, 1.08), v(5.06, 1.08)], { tone: "ink", open: true }),
          poly([v(barrelStart, 1.88), v(barrelEnd, 1.88), v(barrelEnd, 1.54), v(5.06, 1.54)], { tone: "ink", open: true }),
          seg(v(piston, .74), v(piston, 1.88), { tone: "c", bold: true }),
          seg(v(rodStart, 1.31), v(piston, 1.31), { tone: "ink", bold: true }),
          seg(v(rodStart, 1.05), v(rodStart, 1.57), { tone: "ink", bold: true }),
          ...(distance > 0 ? [vec(v(5.04, 1.31), v(5.85, 1.31), { tone: "a", bold: true })] : []),
          txt(v(2.72, 2.25), "Hazne", "c", { small: true, bold: true }),
          txt(v(5.16, .57), "Açık uç", "c", { small: true }),
          txt(v(2.72, .34), `Kalan ${fmt(remainingMl)} mL`, "c", { small: true }),
        ],
        readout: [
          `Alan ${fmt(syringeAreaCm2)} cm² × ilerleme ${fmt(distance)} cm = ${fmt(outgoingMl)} mL çıkan sıvı.`,
          `Haznede ${fmt(remainingMl)} mL kaldı. Toplam ${syringeInitialMl} mL.`,
        ],
      };
    },
  },
  [hydraulicBrakeTitle]: {
    caption: "Ana pistona uygulanan kuvveti değiştir. Sıvı hattındaki basınç artışını ve her balatanın dik kuvvetini oku.",
    alt: "Üstte ana piston, dallanan sıvı hattının uçlarında iki eş kaliper pistonu var. Kaliper pistonları balataları ortadaki diske iki taraftan dik bastırır.",
    param: { label: "Ana pistona uygulanan kuvvet", unit: " N", min: 0, max: 400, step: 100, init: 200 },
    draw: (force) => {
      const { pressureKPa, padForce } = brakePressureTransfer(force);
      const contact = force > 0;
      const padLeft = contact ? 2.33 : 2.13;
      const padRight = contact ? 3.57 : 3.77;
      const discLeft = 2.65;
      const discRight = 3.25;
      return {
        els: [
          rectangle(2.38, 3.36, 3.52, 4.02, "b"),
          seg(v(2.38, 4.02), v(3.52, 4.02), { tone: "c", bold: true }),
          ...(contact ? [vec(v(2.95, 4.77), v(2.95, 4.12), { tone: "a", bold: true })] : []),
          txt(v(2.95, 5.02), `${fmt(force)} N`, "c", { small: true }),
          seg(v(2.95, 3.36), v(2.95, 3), { tone: "b", bold: true }),
          poly([v(.8, 1.92), v(.8, 3), v(5.1, 3), v(5.1, 1.92)], { tone: "b", open: true, bold: true }),
          rectangle(.8, 1.19, padLeft, 1.92, "b"),
          rectangle(padRight, 1.19, 5.1, 1.92, "b"),
          rectangle(padLeft, .99, padLeft + .32, 2.12, "c"),
          rectangle(padRight - .32, .99, padRight, 2.12, "c"),
          rectangle(discLeft, .47, discRight, 2.45, "muted"),
          ...(contact ? [
            vec(v(1.56, 1.54), v(2.29, 1.54), { tone: "a", bold: true }),
            vec(v(4.34, 1.54), v(3.61, 1.54), { tone: "a", bold: true }),
          ] : []),
          txt(v(2.95, 2.73), "Fren sıvısı", "c", { small: true }),
          txt(v(2.95, .15), "Disk", "c", { small: true, bold: true }),
          txt(v(1.59, .61), "Sol balata", "c", { small: true }),
          txt(v(4.31, .61), "Sağ balata", "c", { small: true }),
        ],
        readout: [
          `Ana piston ${brakeMasterAreaCm2} cm². Sıvı hattında ${fmt(pressureKPa)} kPa ek basınç.`,
          `Her çıkış pistonu ${brakePadAreaCm2} cm². Her balata diske dik ${fmt(padForce)} N uygular.`,
        ],
      };
    },
  },
} satisfies Record<string, FigureDef>;
