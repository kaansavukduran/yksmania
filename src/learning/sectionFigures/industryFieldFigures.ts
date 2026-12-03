import { chemistryProfessionFields, industryFields } from "../industryFields";
import { circle, poly, seg, txt, v, vec, type El, type FigureDef } from "./figureKit";
import { box, pad } from "./physicsFigures058Kit";

const drawings: Record<(typeof industryFields)[number]["id"], El[]> = {
  medicine: [
    poly([v(1.1, 0.67), v(2, 0.67), v(2.5, 1.22), v(2, 1.76), v(1.1, 1.76), v(0.6, 1.22)], { tone: "b", fill: "b", smooth: true }),
    seg(v(1.22, 1.22), v(1.88, 1.22), { tone: "ink", thin: true }),
    poly([v(3.53, 0.67), v(5.1, 0.67), v(5.66, 1.22), v(5.1, 1.76), v(3.53, 1.76), v(3, 1.22)], { tone: "a", fill: "a", smooth: true }),
    seg(v(4.32, 0.73), v(4.32, 1.7), { tone: "ink" }),
  ],
  petrochemical: [
    seg(v(0.6, 0.55), v(5.9, 0.55), { tone: "muted" }),
    poly([v(1.75, 0.55), v(2.35, 1.97), v(2.98, 0.55)], { tone: "ink", open: true }),
    seg(v(0.85, 1.57), v(4.1, 2.12), { tone: "a", bold: true }),
    seg(v(4.16, 2.07), v(4.16, 0.73), { tone: "ink" }),
    vec(v(4.24, 0.67), v(5.75, 0.67), { tone: "b" }),
  ],
  paint: [
    box(0.8, 0.57, 5.55, 1.18, "muted"),
    box(0.8, 1.21, 5.55, 1.51, "a"),
    ...[1.03, 1.67, 2.32, 2.96, 3.6, 4.25, 4.89].map((x) =>
      seg(v(x, 0.6), v(x + 0.31, 1.14), { tone: "ink", thin: true }),
    ),
    seg(v(2.93, 1.51), v(3.44, 1.86), { tone: "b", bold: true }),
    seg(v(3.44, 1.86), v(4.42, 2.1), { tone: "ink", bold: true }),
  ],
  fertilizer: [
    box(0.78, 0.5, 5.62, 1.06, "a"),
    seg(v(3.25, 0.63), v(3.25, 2.05), { tone: "c" }),
    poly([v(3.25, 1.58), v(2.5, 1.58), v(2.08, 2.03), v(2.82, 1.97)], { tone: "c", fill: "c", smooth: true }),
    poly([v(3.25, 1.81), v(3.97, 2.19), v(4.38, 2.07), v(3.88, 1.67)], { tone: "c", fill: "c", smooth: true }),
    ...[1.31, 1.85, 2.27, 4.05, 4.63, 5.06].map((x) => circle(v(x, 0.84), 0.09, { tone: "b", fill: "b" })),
    seg(v(3.25, 0.89), v(2.97, 0.58), { tone: "ink", thin: true }),
    seg(v(3.25, 0.89), v(3.53, 0.58), { tone: "ink", thin: true }),
  ],
  treatment: [
    box(1.38, 0.51, 5.03, 1.75, "ink"),
    box(1.41, 0.54, 4.99, 1.22, "b"),
    vec(v(0.55, 1.38), v(1.31, 1.38), { tone: "b" }),
    vec(v(5.1, 1.14), v(5.87, 1.14), { tone: "b" }),
    ...[1.78, 2.16, 2.72, 3.07].map((x) => circle(v(x, 0.7), 0.07, { tone: "a", fill: "a" })),
    vec(v(2.18, 1.58), v(2.18, 0.91), { tone: "a", thin: true }),
    vec(v(3.08, 1.58), v(3.08, 0.91), { tone: "a", thin: true }),
  ],
  textile: [
    box(0.73, 0.62, 2.13, 1.77, "a"),
    circle(v(1.43, 1.19), 0.18, { tone: "ink" }),
    vec(v(2.22, 1.18), v(3.35, 1.18), { tone: "ink", thin: true }),
    ...[3.57, 4.02, 4.47, 4.92, 5.37].map((x) => seg(v(x, 0.64), v(x, 1.79), { tone: "c", bold: true })),
    ...[0.78, 1.08, 1.38, 1.68].map((y) => seg(v(3.52, y), v(5.42, y), { tone: "b" })),
  ],
};

export const industryFieldsFigure: FigureDef = {
  caption: "Bir sektör seç. Görseldeki örneği, bu örnekle yapılan işi ve hangi sorunun araştırılabileceğini birlikte oku.",
  alt: "İlaç biçimleri, petrol hammaddesi, boyalı yüzey, gübre ve bitki, su arıtımı veya iplik ve kumaşı gösteren altı seçilebilir şema.",
  steps: industryFields.map(({ name }) => name),
  draw: (_value, step) => {
    const { id, name, thing, task, question } = industryFields[step];
    return {
      els: [
        ...drawings[id],
        txt(v(3.22, 2.53), name, "c", { bold: true }),
        txt(v(3.22, 0.23), thing, "s", { small: true }),
        ...pad(-0.13, 2.94, 6.59, -0.28),
      ],
      readout: [task, question],
    };
  },
};

export const chemistryProfessionsFigure: FigureDef = {
  caption: "Meslekleri aç. Bir kimya projesine hangi konuda katkı verdiklerini karşılaştır.",
  alt: "Kimya projesinden seçilen mesleğe ve işine inen iki ok. Beş meslek sırayla gösterilir.",
  steps: chemistryProfessionFields.map(({ name }) => name),
  draw: (_value, step) => {
    const { name, short, task } = chemistryProfessionFields[step];
    const labels = name === "Metalurji ve malzeme mühendisi" ? ["Metalurji ve malzeme", "mühendisi"] : [name];
    return {
      els: [
        box(0.42, 2.96, 6.22, 3.69, "muted"),
        txt(v(3.32, 3.325), "Kimya projesi", "c", { bold: true, small: true }),
        vec(v(3.32, 2.91), v(3.32, 2.61), { tone: "ink", thin: true }),
        box(0.42, 1.58, 6.22, 2.56, "a"),
        ...labels.map((text, index) => txt(v(3.32, labels.length === 1 ? 2.07 : 2.32 - 0.49 * index), text, "c", { bold: true, small: true })),
        vec(v(3.32, 1.53), v(3.32, 1.22), { tone: "ink", thin: true }),
        box(0.42, 0.45, 6.22, 1.17, "b"),
        txt(v(3.32, 0.81), short, "c", { small: true }),
        ...pad(-0.01, 4.02, 6.65, 0.12),
      ],
      readout: [`${name}. ${task}`],
    };
  },
};
