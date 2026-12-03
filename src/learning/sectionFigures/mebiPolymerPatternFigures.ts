import { polymerPatterns, polymerProductUses, polymerRecyclingSteps } from "../mebiPolymerPatterns";
import { circle, poly, seg, txt, v, vec, type El, type FigureDef } from "./figureKit";
import { box, pad } from "./physicsFigures058Kit";

export const mebiPolymerPatternFigure: FigureDef = {
  caption: "Dizilişi değiştir. Sekiz birimin sırasını ve A ile B sayılarını birlikte oku.",
  alt: "Bir çizgide sekiz birim bulunur. Birimler A ve B harfleriyle işaretlenir. Tek tür, dönüşümlü ve bloklu örneklerde sıralama değişir.",
  steps: polymerPatterns.map(({ label }) => label),
  draw: (_value, step) => {
    const { units, detail } = polymerPatterns[step];
    const els: El[] = [seg(v(0.72, 0.86), v(7.02, 0.86), { tone: "muted", thin: true })];
    units.forEach((unit, index) => {
      const center = v(0.72 + index * 0.9, 0.86);
      const tone = unit === "A" ? "a" : "b";
      els.push(circle(center, 0.31, { tone, fill: tone, thin: true }), txt(center, unit, "c", { small: true, bold: true }));
    });
    const countA = units.filter((unit) => unit === "A").length;
    els.push(txt(v(3.87, 1.53), `A: ${countA} · B: ${units.length - countA}`, "c", { bold: true }));
    els.push(...pad(-0.12, 1.98, 7.86, 0.24));
    return { els, readout: [detail, "Harfler birim türünü gösterir. Gösterilen bölüm zincirin tüm uzunluğu değildir."] };
  },
};

const objects: Record<typeof polymerProductUses[number]["id"], El[]> = {
  glove: [
    poly([v(1.04, 0.23), v(2.51, 0.23), v(2.54, 1.29), v(2.9, 1.76), v(2.85, 2.52), v(2.59, 2.63), v(2.43, 2.09), v(2.29, 2.13), v(2.27, 2.83), v(2.01, 2.87), v(1.9, 2.25), v(1.7, 2.18), v(1.63, 2.77), v(1.38, 2.72), v(1.32, 1.9), v(0.93, 2.24), v(0.72, 2.01), v(1.02, 1.52)], { fill: "a", tone: "a", thin: true }),
    seg(v(1.08, 0.65), v(2.45, 0.65), { tone: "ink", thin: true }),
  ],
  bag: [
    poly([v(0.64, 0.3), v(2.9, 0.3), v(2.9, 2.71), v(2.39, 2.71), v(2.24, 1.98), v(1.3, 1.98), v(1.17, 2.71), v(0.64, 2.71)], { fill: "b", tone: "b", thin: true }),
    seg(v(0.9, 0.7), v(2.64, 0.7), { tone: "ink", thin: true }),
  ],
  vest: [
    poly([v(0.79, 0.37), v(2.74, 0.37), v(2.74, 1.49), v(2.47, 1.88), v(2.34, 2.74), v(1.98, 2.71), v(1.76, 2.22), v(1.54, 2.71), v(1.18, 2.74), v(1.05, 1.88), v(0.79, 1.49)], { fill: "muted", tone: "ink", thin: true }),
    box(1, 0.65, 2.54, 1.45, "b"), seg(v(1.08, 1.03), v(2.47, 1.03), { tone: "ink", thin: true }),
  ],
  bottle: [
    poly([v(1.17, 0.25), v(2.39, 0.25), v(2.57, 0.6), v(2.57, 1.84), v(2.14, 2.26), v(2.03, 2.56), v(1.53, 2.56), v(1.42, 2.26), v(0.99, 1.84), v(0.99, 0.6)], { fill: "b", tone: "b", thin: true }),
    box(1.47, 2.55, 2.09, 2.79, "a"), box(1.12, 1.04, 2.43, 1.54, "c"),
  ],
  pan: [
    circle(v(1.49, 1.4), 0.97, { tone: "ink", fill: "muted", thin: true }),
    circle(v(1.49, 1.4), 0.7, { tone: "b", fill: "b", thin: true }),
    box(2.44, 1.28, 3.2, 1.52, "ink"),
  ],
  plate: [
    circle(v(1.77, 1.47), 1.08, { tone: "muted", fill: "b", thin: true }),
    circle(v(1.77, 1.47), 0.76, { tone: "ink", thin: true }),
  ],
  window: [
    box(0.69, 0.29, 2.88, 2.71, "muted"), box(0.9, 0.5, 2.67, 2.5, "b"),
    seg(v(1.79, 0.55), v(1.79, 2.45), { tone: "ink", bold: true }),
    seg(v(0.97, 1.49), v(2.61, 1.49), { tone: "ink", bold: true }),
  ],
};

export const mebiPolymerProductFigure: FigureDef = {
  caption: "Ürünü değiştir. Çizimi örnek malzeme ve kullanım işleviyle eşleştir.",
  alt: "Eldiven, ambalaj filmi, koruyucu giysi, içecek şişesi, tava, tabak veya pencere profili ve malzeme örneği.",
  steps: polymerProductUses.map(({ object }) => object),
  draw: (_value, step) => {
    const { id, object, label, purpose, detail } = polymerProductUses[step];
    return {
      els: [
        ...objects[id],
        txt(v(1.79, -0.18), object, "s", { small: true, bold: true }),
        box(3.62, 0.55, 7.14, 2.31, "a"),
        txt(v(5.38, 1.84), label, "c", { bold: true }),
        txt(v(5.38, 1.19), purpose, "c", { small: true }),
        ...pad(-0.25, 3.18, 7.49, -0.66),
      ],
      readout: [detail],
    };
  },
};

export const mebiPolymerRecyclingFigure: FigureDef = {
  caption: "Malzemeyi üç basamakta izle. Bir üründeki kod ilk bilgiyi verir. Yeni ürüne ulaşmak için toplama, ayırma ve işleme gerekir.",
  alt: "Toplama, ayırma ve yeniden işleme üç kutuda. Seçilen basamak vurgulanır. Bir işlenmiş ürünün tekrar toplama yoluna girebileceği altta gösterilir.",
  steps: polymerRecyclingSteps.map(({ label }) => label),
  draw: (_value, step) => {
    const els: El[] = [];
    polymerRecyclingSteps.forEach(({ label }, i) => {
      const x = i * 2.65;
      els.push(box(x, 1.04, x + 2.16, 1.86, i === step ? "a" : "muted"));
      els.push(txt(v(x + 1.08, 1.45), label, "c", { small: true, bold: i === step }));
    });
    els.push(vec(v(2.22, 1.45), v(2.58, 1.45), { tone: "ink" }), vec(v(4.86, 1.45), v(5.22, 1.45), { tone: "ink" }));
    els.push(seg(v(6.38, 0.93), v(6.38, 0.21), { tone: "muted", dash: true }), seg(v(6.38, 0.21), v(1.07, 0.21), { tone: "muted", dash: true }));
    els.push(vec(v(1.07, 0.21), v(1.07, 0.92), { tone: "muted", dash: true }));
    els.push(txt(v(3.72, -0.01), "Yeni ürün yeniden toplanabilir", "s", { small: true }));
    els.push(...pad(-0.39, 2.2, 7.87, -0.52));
    return { els, readout: [polymerRecyclingSteps[step].detail] };
  },
};
