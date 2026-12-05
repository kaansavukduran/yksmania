import { ductPressureState } from "../ductPressure";
import { fmt, poly, txt, vec, v, type FigureDef } from "./figureKit";

export const ductPressureFigure = {
  caption: "İki ölçer arasındaki farkı değiştir. Geçiş açıldığında ok, başlangıçta durgun havanın ilk hareket yönünü gösterir.",
  alt: "Solda oda, sağda açık kanal. Oda ve kanal statik basınç değerleri ayrı yazılı. Basınç farkı varken iki taraf arasında bir yön oku görünüyor.",
  param: { label: "Oda − kanal basıncı", unit: " Pa", min: -20, max: 20, step: 5, init: 10 },
  draw: (difference) => {
    const state = ductPressureState(difference);
    return {
      els: [
        poly([v(0, 0), v(0, 3.25), v(2.8, 3.25), v(2.8, 2.05), v(6.2, 2.05), v(6.2, .75), v(2.8, .75), v(2.8, 0)], { tone: "ink" }),
        txt(v(1.37, 2.65), "Oda", "c"),
        txt(v(1.37, 2.13), `${fmt(state.roomPressurePa, 0)} Pa`, "c", { small: true }),
        txt(v(4.74, 2.66), "Kanal ağzı", "c"),
        txt(v(4.74, 2.27), `${fmt(state.ductPressurePa, 0)} Pa`, "c", { small: true }),
        ...(difference === 0 ? [] : [vec(difference > 0 ? v(1.27, 1.4) : v(4.88, 1.4), difference > 0 ? v(4.88, 1.4) : v(1.27, 1.4), { tone: "a", bold: true })]),
      ],
      readout: [`Oda ${fmt(state.roomPressurePa, 0)} Pa, kanal ${fmt(state.ductPressurePa, 0)} Pa.`, `${state.direction}.`],
    };
  },
} satisfies FigureDef;
