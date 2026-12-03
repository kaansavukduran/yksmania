import { foodProcesses, foodSamples, oilOxidationCases, oilSamples } from "../mebiFoodAndOil";
import { circle, poly, seg, txt, v, vec, type El, type FigureDef } from "./figureKit";
import { box, pad } from "./physicsFigures058Kit";

const freshProduce: El[] = [
  circle(v(0.96, 1.1), 0.52, { tone: "warn", fill: "warn", thin: true }),
  seg(v(0.96, 1.61), v(1.04, 1.92), { tone: "ink", thin: true }),
  poly([v(0.97, 1.75), v(1.45, 1.91), v(1.33, 1.65)], { tone: "b", fill: "b", thin: true }),
  poly([v(1.69, 0.56), v(2.86, 1.43), v(2.36, 1.78)], { tone: "c", fill: "c", thin: true }),
  seg(v(2.52, 1.65), v(2.6, 2.13), { tone: "b", bold: true }),
];
const sealedFood: El[] = [
  box(0.79, 0.49, 2.7, 1.92, "muted"),
  poly([v(0.79, 1.92), v(2.7, 1.92), v(2.43, 2.22), v(1.02, 2.22)], { tone: "ink", fill: "muted", thin: true }),
  box(1.02, 0.84, 2.46, 1.43, "b"), seg(v(1.37, 2.08), v(1.98, 2.08), { tone: "ink", thin: true }),
];

export const mebiFoodLabelComparisonFigure: FigureDef = {
  caption: "Gıda örneğini değiştir. Görünüşü ve etiketten öğrenilebilecek bilgiyi ayrı oku.",
  alt: "İki çizim arasında geçilir. İlkinde meyve ve sebze, ikincisinde kapalı konserve ambalajı gösterilir. İlgili kanıt türü yan kutuda yazılıdır.",
  steps: foodSamples.map(({ label }) => label),
  draw: (_value, step) => {
    const { id, label, evidence, detail } = foodSamples[step];
    return {
      els: [
        ...(id === "fresh" ? freshProduce : sealedFood),
        txt(v(1.76, 0.11), label, "s", { small: true, bold: true }),
        box(3.55, 0.67, 6.85, 1.89, "a"),
        txt(v(5.2, 1.28), evidence, "c", { bold: true }),
        ...pad(-0.25, 2.61, 7.26, -0.5),
      ],
      readout: [detail],
    };
  },
};

export const mebiFoodProcessingFigure: FigureDef = {
  caption: "Altı örneği seç. Ürüne eklenen bileşenleri üretim sırasında uygulanan işlemlerden ayır.",
  alt: "Sol kutu seçili gıda örneğini, sağ kutu bileşen ya da ısıl işlem sınıfını gösterir.",
  steps: foodProcesses.map(({ label }) => label),
  draw: (_value, step) => {
    const { label, role, purpose } = foodProcesses[step];
    return {
      els: [
        box(0, 0.17, 2.65, 1.17, "b"), box(3.36, 0.17, 5.84, 1.17, "a"),
        txt(v(1.325, 0.67), label, "c", { small: true, bold: true }),
        txt(v(4.6, 0.67), role, "c", { small: true, bold: true }),
        vec(v(2.73, 0.67), v(3.28, 0.67), { tone: "ink" }),
        ...pad(-0.36, 1.55, 6.2, -0.25),
      ],
      readout: [purpose],
    };
  },
};

const solidOil: El[] = [
  poly([v(0.55, 0.75), v(2.43, 0.75), v(2.91, 1.43), v(1.02, 1.43)], { tone: "muted", fill: "muted", thin: true }),
  box(0.87, 0.98, 2.35, 1.73, "warn"),
  poly([v(0.87, 1.73), v(2.35, 1.73), v(2.63, 2.02), v(1.16, 2.02)], { tone: "warn", fill: "c", thin: true }),
  poly([v(2.35, 0.98), v(2.63, 1.26), v(2.63, 2.02), v(2.35, 1.73)], { tone: "warn", fill: "warn", thin: true }),
];
const fluidOil: El[] = [
  poly([v(0.97, 0.4), v(2.49, 0.4), v(2.6, 1.08), v(2.38, 1.63), v(2.11, 1.97), v(2.08, 2.27), v(1.38, 2.27), v(1.35, 1.97), v(1.08, 1.63), v(0.86, 1.08)], { tone: "muted", thin: true }),
  poly([v(1, 0.48), v(2.46, 0.48), v(2.52, 1.07), v(2.39, 1.44), v(1.07, 1.44), v(0.94, 1.07)], { tone: "warn", fill: "warn", thin: true }),
  box(1.34, 2.24, 2.12, 2.44, "a"),
];

export const mebiOilAppearanceFigure: FigureDef = {
  caption: "İki yağ örneğinin aynı ortamda görünen hâlini karşılaştır. Hâl bilgisi üretim yöntemiyle birlikte değerlendirilir.",
  alt: "Kâğıt üstünde katı tereyağı dilimi veya cam kapta sıvı zeytinyağı. Seçili örneğin hâli yazılıdır.",
  steps: oilSamples.map(({ label }) => label),
  draw: (_value, step) => {
    const { id, label, state, detail } = oilSamples[step];
    return {
      els: [
        ...(id === "butter" ? solidOil : fluidOil),
        txt(v(1.76, 0.16), label, "s", { small: true, bold: true }),
        box(3.5, 0.6, 6.98, 1.8, "a"),
        txt(v(5.24, 1.2), state, "c", { bold: true }),
        ...pad(-0.24, 2.8, 7.39, -0.48),
      ],
      readout: [detail],
    };
  },
};

export const mebiOilOxidationFigure: FigureDef = {
  caption: "Koşulu değiştir. Yağın saklama ve ısıtma geçmişinin kimyasal değişime nasıl katkı verebildiğini izle.",
  alt: "Bir yağ kabı çiziminin yanında saklama, yüksek ısı ve tekrar ısıtma için ayrı koşul kutuları bulunur.",
  steps: oilOxidationCases.map(({ label }) => label),
  draw: (_value, step) => {
    const { label, factor, detail } = oilOxidationCases[step];
    const els: El[] = [
      box(0.2, 0.36, 2.49, 1.3, "muted", false), box(0.28, 0.43, 2.4, 0.73, "warn"),
      txt(v(1.35, -0.02), "Yağ örneği", "s", { small: true }),
      box(3.74, 0.28, 6.76, 1.78, "a"),
      txt(v(5.25, 1.4), label, "c", { small: true, bold: true }),
      txt(v(5.25, 0.73), factor, "c", { small: true }),
      vec(v(3.55, 1.07), v(2.66, 1.03), { tone: "ink" }),
      ...pad(-0.26, 2.24, 7.16, -0.46),
    ];
    if (step === 0) {
      els.push(circle(v(0.77, 1.69), 0.17, { tone: "c", fill: "c", thin: true }));
      els.push(txt(v(1.11, 1.68), "O₂", "e", { small: true, bold: true }));
    } else {
      els.push(seg(v(0.72, 0.25), v(0.91, 0.07), { tone: "warn", bold: true }), seg(v(1.63, 0.25), v(1.82, 0.07), { tone: "warn", bold: true }));
      if (step === 2) els.push(seg(v(1.16, 0.25), v(1.35, 0.07), { tone: "warn", bold: true }));
    }
    return { els, readout: [detail] };
  },
};
