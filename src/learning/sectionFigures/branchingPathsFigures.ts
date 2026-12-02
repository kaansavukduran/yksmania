import {
  branchingOrderTitle, orderEdges, orderRanks, staircaseCounts, staircasePathsTitle, type OrderNode,
} from "../branchingPaths";
import { circle, seg, txt, v, vec, type El, type FigureDef, type V } from "./figureKit";
import { binomialHistoryFigure, binomialHistoryTitle } from "../binomialHistory";
import { cell } from "./mathFigures060TytKit";

const staircase: FigureDef = {
  caption: "Her çizgi tek bir inişi gösterir. Son satırdaki sayı, o noktaya kadar kaç farklı adım dizisi olduğunu söyler.",
  alt: "Yukarıdaki tek başlangıçtan iki komşuya doğru dallanan yollar. Bir alt noktadaki sayı üstündeki komşulardan gelen yol sayılarının toplamıdır.",
  param: { label: "İniş adımı sayısı", min: 1, max: 5, step: 1, init: 4 },
  draw: (moves) => {
    const { rows, total } = staircaseCounts(moves);
    const place = (level: number, index: number) => v((2 * index - level) * 0.6, -level * 0.82);
    const els: El[] = [];
    for (let row = 0; row < moves; row += 1) {
      for (let column = 0; column <= row; column += 1) {
        const start = place(row, column);
        for (const next of [column, column + 1]) els.push(seg(start, place(row + 1, next), { tone: "muted", thin: true }));
      }
    }
    rows.forEach((row, level) => {
      row.forEach((count, index) => {
        const [x, y] = place(level, index);
        els.push(...cell(x - 0.33, y - 0.21, 0.66, 0.42, String(count), level === moves ? "b" : "muted", { small: false }));
      });
    });
    return { els, readout: [`${moves} adım · ${moves + 1} varış · ${total} farklı yol.`,
      `Soldan sağa ${rows[moves].join(", ")}.`] };
  },
};

const orderPositions: Record<OrderNode, V> = {
  P: v(0, 6.3), Q: v(0, 5.25), R: v(0, 4.2),
  S: v(-1.25, 2.8), T: v(1.25, 2.8), U: v(0, 1.4), V: v(0, 0.35),
};

const orderModel: FigureDef = {
  caption: "Ok küçük sayıdan büyük sayıya gider. İkinci yerleşimde yalnız S ile T’yi değiştir. S + T’yi karşılaştır.",
  alt: "P, Q ve R üstten aşağı sıralı. R’den S ve T’ye birer ok, sonra ikisinden U’ya birer ok var. Son ok U’dan V’ye gider.",
  steps: ["S daha küçük", "T daha küçük"],
  draw: (_value, step) => {
    const ranks = orderRanks(step === 1);
    const els: El[] = orderEdges.map(([from, to]) => {
      const [sx, sy] = orderPositions[from], [ex, ey] = orderPositions[to];
      const t = 0.32;
      const length = Math.hypot(ex - sx, ey - sy);
      const dx = (ex - sx) * t / length, dy = (ey - sy) * t / length;
      return vec(v(sx + dx, sy + dy), v(ex - dx, ey - dy), { tone: "muted", thin: true });
    });
    for (const [node, rank] of ranks) {
      const point = orderPositions[node];
      const branch = node === "S" || node === "T";
      els.push(
        circle(point, 0.28, { tone: branch ? "b" : "muted", fill: branch ? "b" : "muted", thin: true }),
        txt(point, node, "c", { bold: true }),
        txt(v(point[0] + 0.35, point[1]), String(rank), "e", { tone: branch ? "b" : "ink", bold: true }),
      );
    }
    return { els, readout: [
      `S = ${ranks.get("S")}, T = ${ranks.get("T")}. S + T = ${ranks.get("S")! + ranks.get("T")!}.`,
      `Q + S + T = ${ranks.get("Q")! + ranks.get("S")! + ranks.get("T")!}.`,
    ] };
  },
};

export const branchingPathsFigures = {
  "tyt-mat-binom-kaynak-035": { [staircasePathsTitle]: staircase, [binomialHistoryTitle]: binomialHistoryFigure },
  "basit-esitsizlikler": { [branchingOrderTitle]: orderModel },
};
