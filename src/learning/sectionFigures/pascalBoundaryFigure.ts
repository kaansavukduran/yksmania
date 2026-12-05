import { pascalBoundaryTitle, pascalLoadArea, pascalLoadState, pascalVehicleDepths, pascalVehicleFigureTitle } from "../mebiPascalBoundary";
import { circle, fmt, poly, seg, txt, v, vec, type FigureDef } from "./figureKit";

const sideVessel = [
  v(0, 0), v(4.6, 0), v(4.6, 2.8), v(2.7, 2.8),
  v(2.7, 1.1), v(0, 1.1),
];

function sidePiston(force: number) {
  const { increment } = pascalLoadState(force);
  const textPressure = `+${fmt(increment)} kPa`;
  const labels = [
    { name: "K", x: 1.55, y: 1.1, readX: 1.47, readY: 1.62 },
    { name: "L", x: 3.65, y: 0, readX: 3.65, readY: -0.5 },
    { name: "M", x: 3.65, y: 2.8, readX: 3.65, readY: 3.26 },
    { name: "N", x: 4.6, y: 1.4, readX: 5.65, readY: 1.4 },
  ];
  return {
    els: [
      poly(sideVessel, { fill: "b", tone: "ink" }),
      seg(v(0, 0), v(0, 1.1), { tone: "ink", bold: true }),
      ...(force ? [vec(v(-0.85, .55), v(-.06, .55), { tone: "a", bold: true })] : []),
      txt(v(-.75, .99), `${fmt(force)} N`, "c", { small: true }),
      ...labels.flatMap(({ name, x, y, readX, readY }) => [
        circle(v(x, y), .055, { tone: "ink", fill: "ink" }),
        txt(v(readX, readY), `${name} ${textPressure}`, "c", { small: true }),
      ]),
    ],
    readout: [
      `Piston alanı ${fmt(pascalLoadArea)} m². Pistonun eklediği basınç ${fmt(increment)} kPa.`,
      `K, L, M ve N’nin her birine ${fmt(increment)} kPa eklenir.`,
    ],
  };
}

function vehiclePiston(force: number) {
  const { increment, vehicle: [k, l] } = pascalLoadState(force);
  const scale = 4;
  const top = pascalVehicleDepths[1].depth * scale;
  const kHeight = top - pascalVehicleDepths[0].depth * scale;
  return {
    els: [
      poly([v(0, 0), v(5.35, 0), v(5.35, top), v(2.6, top), v(2.6, kHeight * 1.8), v(0, kHeight * 1.8)], { fill: "b", tone: "ink" }),
      seg(v(2.6, top), v(5.35, top), { tone: "ink", bold: true }),
      ...(force ? [
        poly([v(2.92, top + .27), v(3.2, top + .55), v(3.56, top + 1.03), v(4.47, top + 1.03), v(4.84, top + .55), v(5.02, top + .41), v(5.02, top + .27)], { tone: "ink", fill: "a" }),
        circle(v(3.44, top + .25), .21, { tone: "ink", fill: "ink" }),
        circle(v(4.55, top + .25), .21, { tone: "ink", fill: "ink" }),
        vec(v(3.97, top + 1.65), v(3.97, top + 1.13), { tone: "a", bold: true }),
      ] : []),
      txt(v(3.97, top + 1.88), `${fmt(force)} N`, "c", { small: true }),
      circle(v(0, kHeight), .055, { tone: "ink", fill: "ink" }),
      txt(v(-.92, kHeight), `K ${fmt(k.total)} kPa`, "c", { small: true }),
      circle(v(4, 0), .055, { tone: "ink", fill: "ink" }),
      txt(v(4, -.52), `L ${fmt(l.total)} kPa`, "c", { small: true }),
      txt(v(3.94, top * .51), `ΔP ${fmt(increment)} kPa`, "c", { small: true }),
    ],
    readout: [
      `K: ${fmt(k.depth)} m, ${fmt(k.water)} + ${fmt(increment)} = ${fmt(k.total)} kPa.`,
      `L: ${fmt(l.depth)} m, ${fmt(l.water)} + ${fmt(increment)} = ${fmt(l.total)} kPa.`,
      `ΔP = ${fmt(increment)} kPa. Ölçümler arasındaki fark ${fmt(l.total - k.total)} kPa.`,
    ],
  };
}

const pistonLoad = { label: "Pistona dik kuvvet", unit: " N", min: 0, max: 15000, step: 2500, init: 10000 };

export const pascalBoundaryFigures = {
  [pascalBoundaryTitle]: {
    caption: "Piston kuvvetini değiştir. İlk adımda yalnız basınç artışlarını, araba adımında hava hariç toplam basınçları karşılaştır.",
    alt: "İlk adımda piston solda, K dar kolun üstünde, M üst yüzeyde, N sağ duvarda ve L tabanda. İkinci adımda araba üstteki pistonda. K yandaki yüzeyde, daha derindeki L tabanda.",
    steps: ["Dört yüzey", "Pistondaki araba"],
    param: pistonLoad,
    draw: (force, step) => step === 0 ? sidePiston(force) : vehiclePiston(force),
  },
  [pascalVehicleFigureTitle]: {
    caption: "Arabanın oluşturduğu basınç artışını iki derinliğin su katkısına ekle.",
    alt: "Araba üst pistonda. K soldaki duvarda, daha derindeki L tabanda. Çizimde K ve L’nin hava hariç basınçları var.",
    param: pistonLoad,
    draw: vehiclePiston,
  },
} satisfies Record<string, FigureDef>;
