import { prismHeights, prismWidth, steppedPrism } from "../steppedPrism";
import { poly, seg, txt, v, type El, type FigureDef, type V } from "./figureKit";
import { prism, proj } from "./solidKit";

export const steppedPrismFigure: FigureDef = {
  caption: "İlk prizmanın uzunluğunu ve yüksekliğini değiştir. Kesitte parçaları ayır, sonra ince uçları üst üste getir. En 10 cm kalır.",
  alt: "İlk görünümde bir prizmayı iki eş basamaklı parçaya ayıran çizgi. Sonraki görünümde iki ayrı parça. Son görünümde ince uçların üst üste geldiği daha uzun ve alçak bir prizma.",
  param: { label: "İlk prizmanın uzunluğu", min: 10, max: 16, step: 2, init: 12, unit: "cm", plain: true },
  steps: ["İlk prizma", "Eş parçaları ayır", "İnce uçları üst üste getir"],
  picks: prismHeights.map(height => ({ label: `Yükseklik ${height} cm`, title: `İlk yükseklik ${height} cm`, detail: ["İki parça aynı basamak ölçüsünü taşır."] })),
  draw: (length, step, pick = -1) => {
    const height = prismHeights[pick < 0 ? 1 : pick];
    const model = steppedPrism(length, height);
    const scale = 0.29;
    const L = length * scale;
    const t = model.thin * scale;
    const half = L / 2;
    const W = prismWidth * scale;
    const board: V[] = [v(0, 0), v(L, 0), v(L, t), v(half, t), v(half, 2 * t), v(0, 2 * t)];
    const second = (gap: number) => board.map(([x, y]) => v(L - x, 3 * t - y + gap));
    const els: El[] = [];
    if (step < 2) {
      const gap = step === 0 ? 0 : 0.82;
      els.push(poly(board, { fill: "b", tone: "b", bold: true }));
      els.push(poly(second(gap), { fill: "c", tone: "c", bold: true }));
      if (gap) {
        els.push(txt(v(-0.18, t), "A", "w", { bold: true }));
        els.push(txt(v(L + 0.2, 2 * t + gap), "B", "e", { bold: true }));
      }
      els.push(txt(v(L / 2, -0.46), `İlk uzunluk ${length} cm`, "c", { small: true, bold: true }));
    } else {
      const joined = model.joinedLength * scale;
      const front: V[] = [v(0, 0), v(L, 0), v(L, t), v(half, t), v(half, 2 * t), v(0, 2 * t)];
      const outer = prism([[0, 0], [joined, 0], [joined, W], [0, W]], 2 * t, { tone: "ink", fills: { 1: "a" } }).els;
      els.push(...outer, poly(front, { fill: "b", tone: "b", thin: true }));
      els.push(poly([v(L, 0), v(joined, 0), v(joined, 2 * t), v(half, 2 * t), v(half, t), v(L, t)], { fill: "c", tone: "c", thin: true }));
      els.push(seg(proj([half, 2 * t, 0]), proj([half, 2 * t, W]), { tone: "c", dash: true, bold: true }));
      els.push(txt(v(joined / 2, -0.52), `${model.joinedLength} × ${prismWidth} × ${model.thick} cm`, "c", { bold: true, small: true }));
    }
    prismHeights.forEach((value, index) => {
      els.push(txt(v(1.5 + 2.54 * index, -1.33), `${value} cm`, "c", { pick: index, bold: value === height, small: true }));
    });
    els.push(txt(v(-0.85, -1.82), " ", "c"), txt(v(9, 5), " ", "c"));
    return {
      els,
      readout: [
        [`İlk prizma ${length} × ${prismWidth} × ${height} cm. Hacim ${model.originalVolume} cm³.`,
          `İnce uç ${model.thin} cm. Kalın uç ${model.thick} cm. Basamağın uzunluğu ${model.overlap} cm.`,
          `Yeni prizma ${model.joinedLength} × ${prismWidth} × ${model.thick} cm. Dış alan ${model.joinedArea} cm².`][step],
        step === 2 ? `İlk ve yeni hacim ${model.joinedVolume} cm³.` : "Her parça aynı ince ve kalın basamağa sahip.",
      ],
    };
  },
};
