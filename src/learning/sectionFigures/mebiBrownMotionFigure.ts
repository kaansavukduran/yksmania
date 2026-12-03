import { gasAndTracerPaths } from "../mebiBrownMotion";
import { circle, poly, seg, txt, v, vec, type El, type FigureDef } from "./figureKit";
import { pad } from "./physicsFigures058Kit";

const tracerNeighbors = [[-0.67, 0.42], [0.55, 0.46], [0.71, -0.29], [-0.53, -0.48]] as const;

export const mebiBrownMotionFigure: FigureDef = {
  caption: "İzlenen taneciği seç. Sürgüyle izi ortaya çıkar. Gaz molekülünün işaretleri çarpışma yerlerini, izleyicinin işaretleri eş aralıklı gözlem konumlarını gösterir.",
  alt: "İki ayrı şematik yol. Gaz molekülü çarpışma noktaları arasında düz kesitlerle ilerler. Büyük askı taneciğinin konumları düzensizdir. Çevresindeki küçük akışkan molekülleri oklarla gösterilir.",
  steps: gasAndTracerPaths.map(({ name }) => name),
  param: { label: "Adım", min: 0, max: 4, init: 1, step: 1, unit: "" },
  draw: (index, mode) => {
    const sample = gasAndTracerPaths[mode];
    const [x, y] = sample.path[index];
    const tracer = mode === 1;
    const path = sample.path.slice(0, index + 1).map(([px, py]) => v(px, py));
    const els: El[] = [];
    if (path.length > 1) els.push(poly(path, { open: true, tone: "muted", bold: true }));
    for (const position of path.slice(0, -1)) els.push(circle(position, 0.055, { tone: "muted", fill: "muted" }));
    if (tracer) {
      for (const [dx, dy] of tracerNeighbors) {
        els.push(circle(v(x + dx, y + dy), 0.053, { tone: "c", fill: "c" }));
        els.push(vec(v(x + dx * 0.86, y + dy * 0.86), v(x + dx * 0.52, y + dy * 0.52), { tone: "c", thin: true }));
      }
    } else if (path.length > 1) {
      const [px, py] = path[path.length - 2];
      els.push(vec(v(px + (x - px) * 0.40, py + (y - py) * 0.40), v(x, y), { tone: "a" }));
    }
    els.push(circle(v(x, y), tracer ? 0.21 : 0.12, { tone: "warn", fill: "warn" }));
    els.push(seg(v(0.15, 0.27), v(6.3, 0.27), { tone: "muted", thin: true }));
    els.push(txt(v(3.2, 3.55), tracer ? "Büyük izleyici" : "Gaz molekülü", "n", { bold: true, small: true }), ...pad(-0.25, 4.1, 6.58, -0.2));
    return {
      els,
      readout: [sample.description, `Adım ${index}. Çizilen iz şematiktir. Hız veya büyüklük ölçüsü vermez.`],
    };
  },
};
