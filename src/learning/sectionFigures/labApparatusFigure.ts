import { labApparatus } from "../labApparatus";
import { circle, poly, seg, txt, v, type El, type FigureDef, type V } from "./figureKit";
import { box, pad } from "./physicsFigures058Kit";

const outline = (points: V[], smooth = false) => poly(points, { tone: "ink", open: true, smooth, bold: true });
export const labApparatusDrawings: Record<(typeof labApparatus)[number]["id"], El[]> = {
  flask: [
    outline([v(3.67, 2.6), v(3.67, 1.96), v(3.09, 1.62), v(2.89, 1.04), v(3.16, 0.6), v(3.95, 0.43), v(4.74, 0.6), v(5.01, 1.04), v(4.81, 1.62), v(4.23, 1.96), v(4.23, 2.6)], true),
    seg(v(3.08, 1.03), v(4.82, 1.03), { tone: "b", thin: true }),
  ],
  crucible: [
    outline([v(2.91, 1.97), v(3.13, 0.66), v(4.76, 0.66), v(4.98, 1.97)]),
    outline([v(2.78, 2.04), v(3.22, 2.33), v(4.69, 2.33), v(5.13, 2.04)], true),
    seg(v(2.78, 2.04), v(5.13, 2.04), { tone: "ink" }),
    seg(v(3.76, 2.38), v(4.15, 2.38), { tone: "ink", bold: true }),
  ],
  spatula: [
    seg(v(2.26, 1.18), v(4.78, 1.94), { tone: "ink", bold: true }),
    poly([v(4.76, 1.78), v(4.66, 2.06), v(5.77, 2.41), v(5.87, 2.08)], { tone: "ink", fill: "b", smooth: true }),
  ],
  separator: [
    outline([v(3.79, 2.73), v(3.78, 2.39), v(3.07, 1.94), v(3.16, 1.55), v(3.9, 0.96), v(4.64, 1.55), v(4.73, 1.94), v(4.02, 2.39), v(4.01, 2.73)], true),
    seg(v(3.22, 1.55), v(4.58, 1.55), { tone: "b" }),
    seg(v(3.91, 0.94), v(3.91, 0.46), { tone: "ink" }),
    seg(v(3.55, 0.75), v(4.27, 0.75), { tone: "ink", bold: true }),
  ],
  funnel: [
    outline([v(2.69, 2.43), v(3.72, 1.12), v(3.72, 0.48)]),
    outline([v(5.21, 2.43), v(4.18, 1.12), v(4.18, 0.48)]),
    seg(v(2.69, 2.43), v(5.21, 2.43), { tone: "ink", thin: true }),
  ],
  tripod: [
    outline([v(2.68, 2.14), v(3.13, 2.48), v(4.77, 2.48), v(5.22, 2.14), v(4.77, 1.92), v(3.13, 1.92), v(2.68, 2.14)], true),
    ...[2.88, 3.94, 5.0].map((x) => seg(v(x, 2.03), v(3.94 + (x - 3.94) * 1.35, 0.53), { tone: "ink", bold: true })),
  ],
  rod: [
    seg(v(2.24, 0.75), v(5.68, 2.15), { tone: "ink", bold: true }),
    seg(v(2.24, 0.75), v(5.68, 2.15), { tone: "a", thin: true }),
  ],
  lamp: [
    poly([v(2.93, 0.78), v(2.57, 1.28), v(3.07, 1.7), v(4.83, 1.7), v(5.33, 1.28), v(4.97, 0.78)], { tone: "ink", fill: "b", smooth: true }),
    box(3.64, 1.79, 4.29, 2.03, "muted"),
    seg(v(3.955, 2.05), v(3.955, 2.44), { tone: "ink", bold: true }),
  ],
  watch: [
    outline([v(2.35, 1.56), v(3.12, 1.02), v(3.93, 0.88), v(4.74, 1.02), v(5.51, 1.56)], true),
    seg(v(2.35, 1.56), v(5.51, 1.56), { tone: "b", thin: true }),
  ],
  thermometer: [
    outline([v(3.84, 0.97), v(3.84, 2.68), v(4.08, 2.68), v(4.08, 0.97)]),
    circle(v(3.96, 0.74), 0.23, { tone: "ink", fill: "a" }),
    seg(v(3.96, 0.94), v(3.96, 2.13), { tone: "warn" }),
    ...[1.22, 1.52, 1.82, 2.12, 2.42].map((y) => seg(v(4.09, y), v(4.39, y), { tone: "ink", thin: true })),
  ],
  tube: [
    outline([v(3.36, 2.52), v(3.36, 0.85), v(3.59, 0.58), v(4.25, 0.58), v(4.48, 0.85), v(4.48, 2.52)], true),
    seg(v(3.25, 2.52), v(4.59, 2.52), { tone: "ink" }),
    seg(v(3.49, 1.23), v(4.36, 1.23), { tone: "b", thin: true }),
  ],
  mortar: [
    outline([v(2.56, 1.37), v(3.07, 0.67), v(4.85, 0.67), v(5.36, 1.37)], true),
    seg(v(2.56, 1.37), v(5.36, 1.37), { tone: "ink" }),
    poly([v(3.74, 1.39), v(4.07, 1.32), v(5.07, 2.49), v(4.76, 2.65)], { tone: "ink", fill: "b", smooth: true }),
  ],
};

export const labApparatusFigure: FigureDef = {
  caption: "Aracı seç. Gövdeyi, varsa ölçü çizgisini ve çıkışı incele. Ardından aracın hangi işe yaradığını oku.",
  alt: "On iki laboratuvar aracının seçilebilir, ölçekli olmayan çizimleri. Her adımda aracın adı ve görevi yazılıdır.",
  steps: labApparatus.map(({ name }) => name),
  draw: (_value, step) => {
    const { id, name, form, material, purpose } = labApparatus[step];
    return {
      els: [
        ...labApparatusDrawings[id],
        txt(v(3.95, 3.05), name, "c", { bold: true }),
        ...pad(-0.09, 3.52, 7.99, 0.13),
      ],
      readout: [form, `Malzeme örneği: ${material}.`, purpose],
    };
  },
};
