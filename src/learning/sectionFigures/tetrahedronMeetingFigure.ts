import { fromA, fromB, tetraMeeting, type Vertex } from "../tetrahedronMeeting";
import { A, C, L, T, mk } from "./biologyFigures060Kit";

const vertices = {
  A: [87, 223],
  B: [444, 223],
  C: [265, 49],
  D: [266, 165],
} as const satisfies Record<Vertex, readonly [number, number]>;

const edges = [["A", "B"], ["A", "C"], ["A", "D"], ["B", "C"], ["B", "D"], ["C", "D"]] as const;

export const tetraMeetingFigure = mk({
  h: 287,
  caption: "Önce A robotunun, sonra B robotunun hedefini seç. İki ok seçilen ayrıtlardaki gidişi gösterir. Köşeler açık harflerle işaretli.",
  alt: "Dört köşe A, B, C ve D. Her köşe diğer üçüne bağlı. A ve B’den çıkan iki ok robotların seçtiği yolları gösterir. Karşılaşma durumu metin olarak da verilir.",
  steps: fromA.map((target) => `A’dan ${target}’ye`),
  param: { label: "B robotunun seçimi", min: 1, max: 3, step: 1, init: 1, plain: true },
  draw: (value, step) => {
    const destinationA = fromA[step] ?? fromA[0];
    const destinationB = fromB[value - 1] ?? fromB[0];
    const outcome = tetraMeeting(destinationA, destinationB);
    const sameEdge = outcome === "Aynı ayrıt";
    const [ax, ay] = vertices.A;
    const [bx, by] = vertices.B;
    const [xt, yt] = vertices[destinationA];
    const [xu, yu] = vertices[destinationB];
    return {
      els: [
        ...edges.map(([a, b]) => {
          const [x1, y1] = vertices[a];
          const [x2, y2] = vertices[b];
          return L(x1, y1, x2, y2, { tone: "muted", dash: b === "D" });
        }),
        A(ax + (xt - ax) * 0.12, ay + (yt - ay) * 0.12 + (sameEdge ? -7 : 0), ax + (xt - ax) * 0.86, ay + (yt - ay) * 0.86 + (sameEdge ? -7 : 0), "a", { bold: true }),
        A(bx + (xu - bx) * 0.12, by + (yu - by) * 0.12 + (sameEdge ? 7 : 0), bx + (xu - bx) * 0.86, by + (yu - by) * 0.86 + (sameEdge ? 7 : 0), "b", { bold: true }),
        ...Object.entries(vertices).flatMap(([name, [x, y]]) => [
          C(x, y, 5, { tone: "ink", fill: "ink" }),
          T(x + (name === "D" ? 24 : 0), y + (name === "C" ? -24 : name === "D" ? 0 : 25), name, "c", { bold: true }),
        ]),
      ],
      readout: [
        `A robotunun hedefi ${destinationA}. B robotunun hedefi ${destinationB}.`,
        outcome === "Aynı ayrıt" ? "Aynı ayrıtı ters yönlerde seçtiler. Karşılaşırlar."
          : outcome === "Ortak hedef" ? "Aynı hedef köşede karşılaşırlar." : "Yolları ve hedefleri ayrıdır. Karşılaşmazlar.",
      ],
    };
  },
});
