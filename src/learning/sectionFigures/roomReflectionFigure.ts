import { roomReflection, roomReflectionTitle } from "../mebiAcousticObservations";
import { A, C, L, T, mk } from "./biologyFigures060Kit";

const format = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 1 });
const fmt = (value: number) => format.format(value);

export const roomReflectionFigure = {
  [roomReflectionTitle]: mk({
    caption: "Duvarı kaydır. Düz ok doğrudan yolu, kesik oklar duvardan yansıyan yolu gösterir. Altta iki sinyalin varış sürelerini karşılaştır.",
    alt: "Üstte düz duvar, altta ses kaynağı ve dinleyici var. Ses ya doğrudan yatay ilerliyor ya da duvarın ortasından yansıyor.",
    h: 436,
    param: { label: "Duvara dik uzaklık", min: 2, max: 8, step: 1, init: 3, unit: " m", plain: true },
    draw: (wallDistanceM) => {
      const sample = roomReflection(wallDistanceM);
      const sourceX = 222;
      const listenerX = 310;
      const surfaceY = 222;
      const wallY = surfaceY - 22 * wallDistanceM;
      const midX = (sourceX + listenerX) / 2;
      return {
        els: [
          T(midX, wallY - 14, "Düz duvar", "c", { bold: true }),
          L(126, wallY, 406, wallY, { tone: "ink", bold: true }),
          L(126, wallY, 126, surfaceY, { tone: "muted", thin: true }),
          L(120, wallY, 132, wallY, { tone: "muted" }),
          L(120, surfaceY, 132, surfaceY, { tone: "muted" }),
          T(114, (wallY + surfaceY) / 2, `${wallDistanceM} m`, "w"),
          A(sourceX, surfaceY, midX, wallY, "b", { dash: true }),
          A(midX, wallY, listenerX, surfaceY, "b", { dash: true }),
          A(sourceX, surfaceY, listenerX, surfaceY, "a", { bold: true }),
          C(sourceX, surfaceY, 6, { tone: "ink", fill: "ink" }),
          C(listenerX, surfaceY, 6, { tone: "ink", fill: "ink" }),
          T(sourceX - 17, 255, "Kaynak", "w"),
          T(listenerX + 17, 255, "Dinleyici", "e"),
          T(midX, 300, `Doğrudan · ${fmt(sample.directPathM)} m · ${fmt(sample.directMs)} ms`, "c", { tone: "a" }),
          T(midX, 346, `Yansıyan · ${fmt(sample.reflectedPathM)} m · ${fmt(sample.reflectedMs)} ms`, "c", { tone: "b" }),
          T(midX, 400, `Gecikme ${fmt(sample.delayMs)} ms`, "c", { bold: true }),
        ],
        readout: [`Ses doğrudan ${fmt(sample.directMs)} ms sonra gelir. Duvar yansıması ${fmt(sample.delayMs)} ms daha geç gelir.`],
      };
    },
  }),
};
