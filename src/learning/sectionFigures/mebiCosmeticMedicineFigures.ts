import { cosmeticRoles, medicineForms } from "../mebiCosmeticMedicine";
import { circle, poly, seg, txt, v, type El, type FigureDef } from "./figureKit";
import { box, pad } from "./physicsFigures058Kit";

const cosmetics: El[] = [
  box(0.38, 0.25, 1.39, 1.18, "b"), box(0.35, 1.18, 1.43, 1.43, "muted"),
  box(1.62, 0.25, 2.27, 1.96, "c"), box(1.75, 1.96, 2.15, 2.32, "muted"),
  seg(v(2.7, 0.24), v(2.86, 1.74), { tone: "ink", bold: true }),
  poly([v(2.8, 1.71), v(2.62, 2.27), v(2.95, 2.25), v(2.96, 1.74)], { tone: "a", fill: "a", thin: true }),
];

export const mebiCosmeticLabelFigure: FigureDef = {
  caption: "Kozmetik örneğine ait bileşen görevini seç. Ambalajdan görülen biçim ile etiketten öğrenilen görevi ayır.",
  alt: "Kozmetik kabı, şişe ve fırça çiziminin yanında seçili bileşen rolü ve görevi yazılır.",
  steps: cosmeticRoles.map(({ label }) => label),
  draw: (_value, step) => {
    const { label, purpose, detail } = cosmeticRoles[step];
    return {
      els: [
        ...cosmetics,
        txt(v(1.65, -0.14), "Örnek ambalajlar", "s", { small: true }),
        box(3.59, 0.43, 7.27, 2.04, "a"),
        txt(v(5.43, 1.53), label, "c", { small: true, bold: true }),
        txt(v(5.43, 0.87), purpose, "c", { small: true }),
        ...pad(-0.2, 2.58, 7.61, -0.52),
      ],
      readout: [detail],
    };
  },
};

const medicineShapes: Record<typeof medicineForms[number]["id"], El[]> = {
  tablet: [
    circle(v(1.25, 1.1), 0.51, { tone: "b", fill: "b", thin: true }),
    poly([v(1.73, 1.78), v(2.02, 2.27), v(2.4, 2.24), v(2.68, 1.93), v(2.34, 1.43), v(1.93, 1.45)], { tone: "c", fill: "c", thin: true }),
    seg(v(1.85, 1.96), v(2.5, 1.62), { tone: "ink", thin: true }),
    circle(v(2.65, 0.66), 0.34, { tone: "a", fill: "a", thin: true }),
  ],
  syrup: [
    poly([v(1, 0.23), v(2.6, 0.23), v(2.6, 1.69), v(2.27, 1.99), v(2.14, 2.33), v(1.46, 2.33), v(1.33, 1.99), v(1, 1.69)], { tone: "c", fill: "c", thin: true }),
    box(1.42, 2.32, 2.18, 2.61, "muted"), box(1.2, 0.67, 2.4, 1.46, "b"),
  ],
  ointment: [
    poly([v(0.87, 2.4), v(2.63, 2.4), v(2.18, 0.65), v(1.32, 0.65)], { tone: "a", fill: "a", thin: true }),
    box(1.42, 0.26, 2.07, 0.65, "b"), seg(v(1.03, 2.16), v(2.46, 2.16), { tone: "ink", thin: true }),
  ],
  injectable: [
    box(0.91, 0.24, 2.71, 2.56, "muted", false),
    box(1.28, 0.64, 2.33, 1.7, "b"), box(1.45, 1.69, 2.15, 2.03, "a"),
    seg(v(1.03, 2.37), v(2.58, 2.37), { tone: "ink", thin: true, dash: true }),
  ],
};

export const mebiMedicineFormsFigure: FigureDef = {
  caption: "Biçimi değiştir. Ambalaj örneğiyle formun sağlayabildiği işlevi birlikte oku.",
  alt: "Tablet ve kapsül, şurup şişesi, merhem tüpü ve kapalı enjektabl ürün ambalajı. Her çizimde farklı bir form ve işlev gösterilir.",
  steps: medicineForms.map(({ label }) => label),
  draw: (_value, step) => {
    const { id, label, form, purpose, detail } = medicineForms[step];
    return {
      els: [
        ...medicineShapes[id],
        txt(v(1.79, -0.16), label, "s", { small: true, bold: true }),
        box(3.58, 0.39, 7.45, 2.17, "a"),
        txt(v(5.515, 1.63), form, "c", { small: true, bold: true }),
        txt(v(5.515, 0.91), purpose, "c", { small: true }),
        ...pad(-0.15, 2.92, 7.79, -0.6),
      ],
      readout: [detail],
    };
  },
};
