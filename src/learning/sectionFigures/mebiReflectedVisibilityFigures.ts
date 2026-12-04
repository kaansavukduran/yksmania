import { reflectedVisibilityCases, reflectedVisibilityExampleTitle, reflectedVisibilityTitle } from "../mebiReflectedVisibility";
import { A, C, L, R, T, mk } from "./biologyFigures060Kit";

function lightPaths(step: number) {
  const state = reflectedVisibilityCases[step] ?? reflectedVisibilityCases[0];
  const topHeight = 131;
  const eyeHeight = 131;
  return {
    els: [
      T(266, 33, state.label, "c", { bold: true }),
      C(61, 131, 21, { tone: state.lamp ? "warn" : "muted", fill: state.lamp ? "warn" : "muted", bold: true }),
      C(228, topHeight, 24, { tone: "ink", fill: "muted", bold: true }),
      C(467, eyeHeight, 8, { tone: "b", fill: "b", bold: true }),
      ...(state.lamp ? [
        A(87, 119, 204, 121, "a"),
        A(87, 143, 204, 141, "a"),
        A(248, 117, 314, 75, "b"),
        A(248, 145, 314, 187, "b"),
      ] : []),
      ...(state.lamp && !state.obstacle ? [A(253, 131, 454, 131, "b", { bold: true })] : []),
      ...(state.obstacle ? [
        R(360, 83, 371, 179, { tone: "ink", fill: "ink", bold: true }),
        A(253, 131, 356, 131, "b", { bold: true }),
        T(366, 204, "Opak levha", "c", { bold: true }),
        L(375, 131, 454, 131, { tone: "muted", dash: true }),
      ] : []),
      T(61, 204, "Lamba", "c", { bold: true }),
      T(218, 204, "Mat top", "c", { bold: true }),
      T(466, 204, "Göz", "c", { bold: true }),
      T(266, 257, state.result, "c", { bold: true }),
    ],
    readout: [
      state.lamp ? "Lambadan gelen ışık topu aydınlatır." : "Başka bir kaynak yoksa top doğrudan ışık almaz.",
      state.obstacle ? "Levha, toptan göze yönelen ışığı durdurur." : state.result + ".",
    ],
  };
}

export const mebiReflectedVisibilityFigures = {
  [reflectedVisibilityTitle]: mk({
    caption: "Lambadan topa ve toptan göze giden yolları ayrı incele. Top, kendisine gelen ışığı farklı yönlere yansıtır.",
    alt: "Solda lamba, ortada mat top, sağda göz var. Işığın ulaştığı yollar ve gerektiğinde opak levha çiziliyor.",
    steps: reflectedVisibilityCases.map(item => item.label),
    h: 286,
    draw: (_, step) => lightPaths(step),
  }),
  [reflectedVisibilityExampleTitle]: mk({
    caption: "Lamba topu aydınlatıyor. Levha toptan göze giden yolu kapatıyor.",
    alt: "Lambanın iki ışını topa ulaşıyor. Topun göze doğru yansıttığı ışın, aradaki opak levhada duruyor.",
    h: 286,
    draw: () => lightPaths(2),
  }),
};
