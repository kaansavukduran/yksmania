import { labSignRoles } from "../labSignRoles";
import { circle, poly, seg, txt, v, type El, type FigureDef } from "./figureKit";
import { box, pad } from "./physicsFigures058Kit";

const drawings: Record<(typeof labSignRoles)[number]["id"], El[]> = {
  gloves: [
    poly([v(3.34, 0.77), v(3.11, 1.47), v(2.91, 1.89), v(3.08, 2.04), v(3.41, 1.75), v(3.44, 2.37), v(3.67, 2.39), v(3.81, 1.87), v(3.83, 2.61), v(4.04, 2.61), v(4.16, 1.88), v(4.21, 2.52), v(4.42, 2.46), v(4.46, 1.79), v(4.62, 2.31), v(4.82, 2.19), v(4.72, 1.33), v(4.44, 0.77)], { tone: "ink", fill: "a", smooth: true }),
    seg(v(3.37, 1.01), v(4.52, 1.01), { tone: "ink", thin: true }),
  ],
  goggles: [
    box(2.42, 1.21, 3.62, 1.93, "b"),
    box(4.24, 1.21, 5.44, 1.93, "b"),
    poly([v(2.2, 1.86), v(2.64, 2.13), v(5.22, 2.13), v(5.66, 1.86)], { tone: "ink", open: true }),
    seg(v(3.65, 1.63), v(4.21, 1.63), { tone: "ink", bold: true }),
  ],
  coat: [
    poly([v(3.43, 2.56), v(3, 2.36), v(2.55, 1.45), v(2.97, 1.25), v(3.34, 1.89), v(3.08, 0.78), v(4.79, 0.78), v(4.53, 1.89), v(4.9, 1.25), v(5.32, 1.45), v(4.87, 2.36), v(4.44, 2.56), v(3.94, 2.04)], { tone: "ink", fill: "b" }),
    seg(v(3.94, 2.04), v(3.94, 0.79), { tone: "ink" }),
  ],
  toxic: [
    box(3.21, 0.73, 4.65, 2.12, "b"),
    box(3.52, 2.13, 4.33, 2.51, "ink"),
    circle(v(3.93, 1.49), 0.25, { tone: "ink", bold: true }),
    seg(v(3.64, 1.09), v(4.21, 1.36), { tone: "ink" }),
    seg(v(4.21, 1.09), v(3.64, 1.36), { tone: "ink" }),
  ],
  sharp: [
    poly([v(2.87, 0.88), v(3.27, 1.7), v(4.87, 2.34), v(5.15, 2), v(3.9, 1.11)], { tone: "ink", fill: "b" }),
    seg(v(3.29, 1.7), v(3.91, 1.11), { tone: "ink" }),
  ],
  hot: [
    box(2.41, 0.76, 5.47, 1.02, "muted"),
    ...[3, 3.94, 4.88].map((x) => poly([v(x, 1.17), v(x - 0.14, 1.55), v(x + 0.17, 1.96), v(x, 2.38)], { tone: "warn", open: true, smooth: true })),
  ],
  glass: [
    poly([v(2.52, 2.44), v(2.74, 0.78), v(5.13, 0.78), v(5.35, 2.44)], { tone: "ink", open: true }),
    poly([v(3.69, 2.35), v(4.05, 1.92), v(3.68, 1.6), v(4.31, 1.26), v(4.16, 0.84)], { tone: "a", open: true }),
  ],
  fire: [
    poly([v(3.22, 0.83), v(2.96, 1.35), v(3.27, 2.07), v(3.54, 1.57), v(3.87, 2.56), v(4.56, 1.97), v(4.91, 1.37), v(4.69, 0.83)], { tone: "warn", fill: "warn", smooth: true }),
  ],
  electric: [
    poly([v(4.15, 2.65), v(3.1, 1.55), v(3.73, 1.55), v(3.55, 0.69), v(4.8, 1.91), v(4.07, 1.91)], { tone: "warn", fill: "warn" }),
  ],
  radiation: [
    poly([v(2.62, 0.53), v(3.93, 2.83), v(5.24, 0.53)], { tone: "ink", swatch: "#f9d83b" }),
    poly(Array.from({ length: 24 }, (_, index) => {
      const angle = index * Math.PI / 12;
      return v(3.93 + 0.18 * Math.cos(angle), 1.39 + 0.18 * Math.sin(angle));
    }), { tone: "ink", swatch: "#111111" }),
    ...[30, 150, 270].map((direction) => {
      const points = (radius: number, degree: number) => {
        const angle = (direction + degree) * Math.PI / 180;
        return v(3.93 + radius * Math.cos(angle), 1.39 + radius * Math.sin(angle));
      };
      return poly([
        points(0.29, -24), points(0.66, -27), points(0.72, -12), points(0.72, 12), points(0.66, 27),
        points(0.29, 24),
      ], { tone: "ink", swatch: "#111111" });
    }),
  ],
};

export const labSignRolesFigure: FigureDef = {
  caption: "İşareti seç. Şemada işaretin görevi, aşağıda okul laboratuvarı için ilk davranış yer alır.",
  alt: "Koruyucu donanım, çalışma alanı uyarısı ve iyonlaştırıcı radyasyon örnekleri sırayla gösteriliyor.",
  steps: labSignRoles.map(({ name }) => name),
  draw: (_value, step) => {
    const { id, name, role, detail } = labSignRoles[step];
    return {
      els: [
        ...drawings[id],
        txt(v(3.93, 3.11), name, "c", { small: true, bold: true }),
        txt(v(3.93, 0.2), role, "s", { small: true }),
        ...pad(-0.13, 3.52, 7.98, -0.29),
      ],
      readout: [detail],
    };
  },
};
