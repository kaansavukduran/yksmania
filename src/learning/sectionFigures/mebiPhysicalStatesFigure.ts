import { argonNuclei, ionizedArgon, phaseNames } from "../mebiPhysicalStates";
import { circle, poly, txt, v, type El, type FigureDef, type V } from "./figureKit";

const width = 7;
const height = 3.8;
const roundTrip = (position: number, limit: number) => {
  const wrapped = ((position % (2 * limit)) + 2 * limit) % (2 * limit);
  return wrapped <= limit ? wrapped : 2 * limit - wrapped;
};
const spread = (index: number, time: number): V => {
  const rate = 0.66;
  const x = roundTrip(0.58 + index * 1.81 + time * rate * (index % 2 ? -1 : 1), width - 0.9);
  const y = roundTrip(0.85 + index * 0.91 + time * rate * (index % 3 ? 0.65 : -0.84), height - 0.81);
  return v(x + 0.45, y + 0.41);
};
// A schematic spread keeps the charge symbols legible in every frame.
const plasmaSites = [0, 7, 9, 14, 1, 2, 5, 6, 8, 11, 12, 15, 3, 4, 10, 13];
const plasma = (index: number, time: number): V => {
  const site = plasmaSites[index];
  const pace = index >= argonNuclei ? 3.4 : 1.7;
  return v(
    0.8 + site % 4 * 1.75 + 0.22 * Math.sin(time * pace + index),
    0.53 + Math.floor(site / 4) * 0.89 + 0.17 * Math.cos(time * pace + index),
  );
};
const lattice = (index: number, time: number): V => v(
  1.21 + (index % 4) * 0.65 + 0.045 * Math.sin(time * 5 + index),
  0.55 + Math.floor(index / 4) * 0.65 + 0.045 * Math.cos(time * 5 + index),
);
const liquid = (index: number, time: number): V => v(
  roundTrip(0.45 + index * 1.37 + time * (index % 2 ? 0.4 : -0.4), width - 0.94) + 0.48,
  0.65 + (index % 3) * 0.47 + 0.11 * Math.sin(time * 4 + index),
);

export const mebiPhysicalStatesFigure: FigureDef = {
  caption: "Hâli seçip zamanı ilerlet. Katıdaki titreşim, sıvıdaki komşu değişimi ve gazdaki yayılma aynı sayıda çekirdekle gösterilir.",
  alt: "Argonun dört hâlinden biri. Katıda düzenli, sıvıda kabın altında yakın, gazda yayılmış tanecikler var. Plazmada nötr taneciklere artı iyon ve eksi elektron işaretleri ekleniyor.",
  steps: [...phaseNames],
  param: { label: "Model zamanı", min: 0, max: 4, step: 0.05, init: 0, unit: " s", once: true, playMs: 6000 },
  draw: (time, phase) => {
    const els: El[] = [poly([v(0, 0), v(width, 0), v(width, height), v(0, height)], { tone: "muted", thin: true })];
    for (let index = 0; index < argonNuclei; index++) {
      const position = phase === 0 ? lattice(index, time) : phase === 1 ? liquid(index, time) : phase === 2 ? spread(index, time) : plasma(index, time);
      const ion = phase === 3 && index < ionizedArgon;
      els.push(circle(position, 0.2, { tone: ion ? "warn" : "b", fill: ion ? "warn" : "b" }));
      if (ion) els.push(txt(position, "+", "c", { small: true, bold: true }));
    }
    if (phase === 3) {
      for (let index = 0; index < ionizedArgon; index++) {
        const position = plasma(argonNuclei + index, time);
        els.push(circle(position, 0.14, { tone: "c", fill: "c" }));
        els.push(txt(position, "−", "c", { small: true, bold: true }));
      }
    }
    return {
      els,
      readout: phase === 3 ? [`${argonNuclei - ionizedArgon} nötr Ar · ${ionizedArgon} Ar⁺ · ${ionizedArgon} serbest e⁻. Çekirdek sayısı ${argonNuclei}, toplam yük 0.`]
        : [`${phaseNames[phase]} · ${argonNuclei} nötr argon atomu.`, ["Komşularını değiştirmeden titreşir.", "Kabın alt bölümünde yakın kalır ve komşuları değişir.", "Kabın içinde daha geniş alana yayılır."][phase]],
    };
  },
};
