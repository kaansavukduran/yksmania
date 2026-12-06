import { txt, type Question } from "../domain/model";
import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

/*
 * Forge 1113 (F5) soru bankası dalgası: özgün AYT Matematik, AYT Geometri ve
 * TYT Türkçe paragraf soruları. Taslakta doğru seçenek her zaman ilk sıradadır;
 * `positions` dizisi onu kalıcı yerine taşır. Kimlik, seçenek sırası ve cevap
 * indeksi kayıt sözleşmesidir: yeni soru yalnız dizinin sonuna eklenir.
 */
type Five = readonly [string, string, string, string, string];
type Geometry = Extract<SourceQuestionFigureSpec, { kind: "geometry" }>;
export type Draft1113 = {
  /** Sorunun eklendiği mevcut dersin kimliği. */
  l: string;
  passage?: string;
  p: string;
  /** Seçenekler; ilki doğru. */
  o: Five;
  /** Her seçeneğin gerekçesi; sıra `o` ile aynı. */
  r: Five;
  h: string;
  k: string;
  s: string;
  st: readonly string[];
  e: string;
  c: string;
  fig?: Geometry;
};
export type FigureCard1113 = {
  question: Question;
  figure: Geometry;
};

export function build1113(drafts: readonly Draft1113[], positions: readonly number[]) {
  if (drafts.length !== positions.length) throw new Error("F1113_POSITIONS");
  const byLesson: Record<string, Question[]> = {};
  const figures: FigureCard1113[] = [];
  drafts.forEach((d, i) => {
    const answer = positions[i];
    const rotate = <T,>(values: readonly T[]) => values.map((_, n) => values[(n - answer + 5) % 5]);
    const list = (byLesson[d.l] ??= []);
    const question: Question = {
      id: `f1113-${d.l}-${list.length + 1}`,
      ...(d.passage ? { passage: txt(d.passage) } : {}),
      prompt: txt(d.p),
      options: rotate(d.o).map(txt),
      answer,
      hint: txt(d.h),
      explanation: txt(`${d.st.join(" ")} ${d.r[0]}`),
      skill: d.l,
      guidance: {
        knowledge: [d.k],
        strategy: d.s,
        steps: [...d.st],
        optionReasons: rotate(d.r),
        commonError: d.e,
        check: d.c,
      },
    };
    list.push(question);
    if (d.fig) figures.push({ question, figure: d.fig });
  });
  return { byLesson, figures };
}

type P = readonly [number, number];
const minus = (v: number) => (v < 0 ? `−${-v}` : String(v));
/** Dik koordinat düzlemi çizimi: her kare bir birim, eksenler ve adlandırılmış noktalar. */
export function plane1113(o: {
  title: string;
  alt: string;
  range: readonly [number, number, number, number];
  points?: readonly { at: P; label?: string; dx?: number; dy?: number }[];
  segments?: readonly { from: P; to: P; dashed?: boolean; emphasis?: boolean }[];
  circles?: readonly { center: P; radius: number }[];
}): Geometry {
  const [x0, x1, y0, y1] = o.range;
  const unit = Math.min(28, Math.floor(340 / Math.max(x1 - x0, y1 - y0)));
  const pad = 26;
  const plot = ([x, y]: P): P => [pad + unit * (x - x0), pad + unit * (y1 - y)];
  const w = unit * (x1 - x0) + 2 * pad;
  const h = unit * (y1 - y0) + 2 * pad;
  const axes: { from: P; to: P }[] = [];
  const labels: NonNullable<Geometry["labels"]>[number][] = [];
  if (y0 <= 0 && y1 >= 0) {
    axes.push({ from: plot([x0, 0]), to: plot([x1, 0]) });
    labels.push({ at: [plot([x1, 0])[0] + 6, plot([x1, 0])[1] + 5], text: "x", anchor: "start" });
  }
  if (x0 <= 0 && x1 >= 0) {
    axes.push({ from: plot([0, y0]), to: plot([0, y1]) });
    labels.push({ at: [plot([0, y1])[0], plot([0, y1])[1] - 8], text: "y", anchor: "middle" });
  }
  if (x0 <= 0 && x1 >= 0 && y0 <= 0 && y1 >= 0)
    labels.push({ at: [plot([0, 0])[0] - 5, plot([0, 0])[1] + 15], text: "0", anchor: "end" });
  for (const p of o.points ?? [])
    if (p.label)
      labels.push({ at: [plot(p.at)[0] + (p.dx ?? 8), plot(p.at)[1] + (p.dy ?? -8)], text: p.label, anchor: "start", size: 13 });
  return {
    kind: "geometry",
    title: o.title,
    alt: o.alt,
    caption: "Her kare bir birim. Çizim verileri gösterir; ölçüm için değil.",
    viewBox: [0, 0, w, h],
    grid: { from: plot([x0, y1]), to: plot([x1, y0]), cell: unit },
    segments: [
      ...axes,
      ...(o.segments ?? []).map((s) => ({ from: plot(s.from), to: plot(s.to), dashed: s.dashed, emphasis: s.emphasis ?? true })),
    ],
    points: (o.points ?? []).map((p) => ({ at: plot(p.at), emphasis: true })),
    circles: (o.circles ?? []).map((c) => ({ center: plot(c.center), radius: unit * c.radius })),
    labels,
  };
}
/** "(x; y)" biçiminde koordinat metni. */
export const pt1113 = (x: number, y: number) => `(${minus(x)}; ${minus(y)})`;
